# Security Summary

**Reviewed Files**: 11  
**Issues Resolved**: 3  

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Unbounded Form Inputs & Raw Control Chars | `src/utils/assessment.ts`, `src/components/PreAssessmentTool.tsx` | 382–448 | Patient name, notes, and area selections lacked explicit length caps, bidirectional control-character filtering, and allowlist enforcement before building outbound WhatsApp text. | Medium | Fixed | Added `sanitizePlainText`, `maxLength` attributes (`80` / `20` / `240`), angle-bracket and control/bidi character stripping, and allowlist checks against `AFFECTED_AREA_OPTIONS`. |
| Unvalidated Outbound Links | `src/utils/assessment.ts`, `src/components/FaqAndLocation.tsx` | 391–407 | External map, WhatsApp, and social links lacked a centralized strict `https:` and hostname allowlist validator. | Medium | Fixed | Added `sanitizeExternalUrl` enforcing strict `https:` scheme and explicit allowlisted hostnames (`wa.me`, `www.google.com`, `www.facebook.com`), returning `#` on invalid URLs, alongside `rel="noopener noreferrer"`. |
| Missing Production Security Headers & Leftover Static Assets | `public/_headers`, `vercel.json`, `index.html`, `public/assets/aistudio/` | — | Production deployment lacked strict CSP, clickjacking, MIME-sniffing, and permissions headers, and `public/assets/aistudio/` held unused design reference screenshots copied into `dist/`. | Low | Fixed | Removed unused static screenshots from `public/assets/aistudio/`, added `<meta name="referrer" content="strict-origin-when-cross-origin" />`, and shipped production HTTP security header configs (`_headers` and `vercel.json`). |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Text Rendering | `src/components/PreAssessmentTool.tsx`, `src/components/FaqAndLocation.tsx` | Renders all user-entered fields via safe React text nodes (`<pre>{submittedSummary}</pre>`) with zero raw HTML injection. |
| Dependency Security | `package.json`, `bun.lock` | Verified 261 resolved dependencies via `bun audit` with 0 reported vulnerabilities. |
| Secrets & Credentials | `.env.example`, `src/` | Pure static client application with no embedded API keys, tokens, or private credentials in client code. |

## PoC Verification

### Unsanitized Input and Control Character Injection in WhatsApp Summary
#### Summary
| Field | Value |
|---|---|
| Issue Type | Unbounded Text & Control-Character Injection |
| Impact | Medium |
| Affected File | `src/utils/assessment.ts:382` |
| Test Scenario | Submitting `<img src=x>Ana López` with unapproved area `<script>bad</script>` and `\u0000` / `\u202E` control characters to `buildAssessmentSummary` |

#### How It Was Fixed
Added `sanitizePlainText` to strip ASCII control characters, Unicode bidirectional overrides, and angle brackets while capping string length, and filtered `affectedAreas` strictly against `AFFECTED_AREA_OPTIONS`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Input enters `buildAssessmentSummary(input)` | Raw payload enters formatter |
| 2 | `sanitizePlainText` and `AFFECTED_AREA_OPTIONS.includes` execute at `src/utils/assessment.ts:435-445` | Angle brackets, control characters, and non-allowlisted areas stripped |
| 3 | Output encoded into `buildWhatsAppUrl` (`sanitizeExternalUrl` for `wa.me`) | **Handled Safely** |

#### Conclusion
**Fix Verified** - Automated unit tests confirm disallowed characters, non-allowlisted areas, and unsafe `javascript:`/`http:` URLs are stripped or rejected before rendering or linking.
