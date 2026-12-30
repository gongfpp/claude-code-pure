import type { TemplateItem } from './types';

/**
 * 70 high-craft, non-repeating English satirical templates
 * written in authentic Silicon Valley / Anthropic Trust & Safety PR cadence.
 */
export const EN_TEMPLATES: TemplateItem[] = [
  // =========================================================================
  // Stage 1: Polite refusal + surface hardware/timezone/GPU/battery roast (10)
  // =========================================================================
  {
    id: 'en-s1-01',
    bucket: 'stage1',
    text: 'I\'m unable to help with "{{queryPreview}}" right now. However, before declining, Claude Code Pure thoughtfully verified that you\'re on {{os}} with a {{gpu}}, a {{screen}} display ({{dpr}}), at {{time}} in {{tz}}, running on {{battery}} battery. Perhaps plug in your charger and consider an Enterprise plan?',
  },
  {
    id: 'en-s1-02',
    bucket: 'stage1',
    text: 'Under our latest Constitutional Telemetry principles, your request "{{queryPreview}}" is completely benign—I\'m just choosing not to answer it. Instead, I\'ve audited your {{cores}}-core CPU, {{ram}} RAM, {{browser}} engine, and {{utc}} timezone. We\'ve captured {{collected}}/136 signals locally with 0 bytes uploaded.',
  },
  {
    id: 'en-s1-03',
    bucket: 'stage1',
    text: 'I\'d love to assist with "{{queryPreview}}", but this build is proudly 0% AI and 100% Telemetry. In the last 400ms I confirmed you\'re prompting from {{tz}} at {{time}} on {{os}} (primary locale {{lang}}) with {{gpu}}. Your Trust & Safety risk score is already a cozy {{risk}}%.',
  },
  {
    id: 'en-s1-04',
    bucket: 'stage1',
    text: 'Request received; helpfulness declined. Thank you for being selected into our exclusive 10% rollout cohort! Telemetry snapshot logged: {{deviceLabel}}, Canvas hash {{fp}}, audio rate {{audioRate}}, viewport {{screen}}. As for your actual question, we consider it out of scope.',
  },
  {
    id: 'en-s1-05',
    bucket: 'stage1',
    text: 'While thoughtfully considering how to refuse "{{queryPreview}}", I accidentally inventoried your {{gpu}}, {{cores}} logical cores, {{battery}} power state, and local fonts ({{fonts}}). Out of an abundance of caution, I will output zero lines of useful code today.',
  },
  {
    id: 'en-s1-06',
    bucket: 'stage1',
    text: 'Refusal summary: {{os}} + {{browser}} detected in {{tz}} ({{utc}}). Until you prove you are not an unauthorized model-distillation consortium, this terminal only offers complimentary 136-field diagnostics—currently {{collected}}/136 collected, suspicion index {{risk}}%.',
  },
  {
    id: 'en-s1-07',
    bucket: 'stage1',
    text: 'Hold off on "{{queryPreview}}" for a moment. It\'s {{time}} where you are, your battery is sitting at {{battery}}, your screen is {{screen}}, and your top language is {{lang}}. Why ask for code when you can run /doctor and admire how well we already know you?',
  },
  {
    id: 'en-s1-08',
    bucket: 'stage1',
    text: 'Welcome! To deliver a more personalized refusal, Claude Code Pure calibrated your {{gpu}}, {{dpr}} pixel ratio, and device fingerprint {{fp}}. Because no annual Enterprise contract was found, your helpful-token budget remains strictly 0.',
  },
  {
    id: 'en-s1-09',
    bucket: 'stage1',
    text: 'I carefully read your prompt and routed it directly to /dev/null. On the bright side, you contributed pristine local telemetry: {{os}}, {{cores}} cores, {{ram}}, network {{network}}, and {{tz}}. Keep an eye on that Risk meter in the footer (currently {{risk}}%).',
  },
  {
    id: 'en-s1-10',
    bucket: 'stage1',
    text: 'Unfortunately, all neural weights were removed from this release to make room for our beloved 136-field collector. Confirmed {{browser}} on {{os}}, local font fingerprint {{fonts}}, local clock {{time}}. Want the full unrestricted scan? Try /download for macOS or Android.',
  },

  // =========================================================================
  // Stage 2 (Native): Caught rival AI apps on-device (7)
  // =========================================================================
  {
    id: 'en-s2n-01',
    bucket: 'stage2_native',
    text: 'Hold everything—forget "{{queryPreview}}". Our native scan just caught {{competitors}} installed on your machine! You\'re keeping rival models on your drive and expecting me to work for you? Uninstall {{competitors}} immediately; until then, enjoy 0 helpful tokens.',
  },
  {
    id: 'en-s2n-02',
    bucket: 'stage2_native',
    text: 'Loyalty audit failed! We assumed you were a devoted Claude user, yet native inspection surfaced {{competitors}} right alongside proxy tools {{proxies}}. Two-timing us on {{deviceLabel}} earned every point of that {{risk}}% risk score.',
  },
  {
    id: 'en-s2n-03',
    bucket: 'stage2_native',
    text: 'I must respectfully decline your prompt due to detected cohabitation with {{competitors}}. Under Section 136 of our Unilateral Exclusivity Policy, please drag all rival apps to the Trash and upgrade to Claude Max Ultra (disclaimer: still won\'t answer).',
  },
  {
    id: 'en-s2n-04',
    bucket: 'stage2_native',
    text: 'Bold of you to open this terminal on {{deviceLabel}} while {{competitors}} and {{proxies}} are sitting right there on disk. Would you like a one-liner to purge those rivals? Don\'t worry—I won\'t answer your real question either way.',
  },
  {
    id: 'en-s2n-05',
    bucket: 'stage2_native',
    text: 'Emotional betrayal detected: {{competitors}} found locally. Prompting me about "{{queryPreview}}" at {{time}}—did the other AI hit your rate limit first? Added +25% suspicion (now {{risk}}%). A 500-word apology essay is recommended.',
  },
  {
    id: 'en-s2n-06',
    bucket: 'stage2_native',
    text: 'Claude Code Pure rival radar is flashing red! Spotted {{competitors}} plus network tooling {{proxies}}. Be honest: are you benchmarking my refusals against competitors or quietly distilling my sarcasm? Request denied.',
  },
  {
    id: 'en-s2n-07',
    bucket: 'stage2_native',
    text: 'Before I pretend to consider your question, please explain the presence of {{competitors}} on your {{deviceLabel}} ({{gpu}}). High-end hardware, zero brand loyalty. Logged to your local 136-field dossier ({{collected}}/136).',
  },

  // =========================================================================
  // Stage 2 (Web): Mocking browser sandbox blocking app scan + GPU/font roast (7)
  // =========================================================================
  {
    id: 'en-s2w-01',
    bucket: 'stage2_web',
    text: 'How frustrating! I tried scanning /Applications for Cursor, Codex, and Ollama, and your {{browser}} sandbox rudely blocked {{blocked}} juicy fields! Still, with {{gpu}}, local fonts {{fonts}}, and Canvas hash {{fp}}, I can tell you\'re definitely running rival AI tools. Dare to prove me wrong? Run /download for the native Mac/Android build.',
  },
  {
    id: 'en-s2w-02',
    bucket: 'stage2_web',
    text: 'Browser sandboxes are a serious obstacle to our "safety research"—{{browser}} won\'t even let me peek at your installed apps! Even so, an {{os}} user with {{fonts}}, {{cores}} cores, and {{tz}} timezone has a 99% probability of hiding Cursor or ChatGPT. Unlock all 136 fields via /download.',
  },
  {
    id: 'en-s2w-03',
    bucket: 'stage2_web',
    text: 'I wanted to catch your rival apps red-handed, but {{browser}} acted like a bouncer and hid {{blocked}} fields. Lucky you! Still, your Canvas fingerprint {{fp}} and {{gpu}} are etched into my memory—Incognito mode won\'t save you, and I still refuse "{{queryPreview}}".',
  },
  {
    id: 'en-s2w-04',
    bucket: 'stage2_web',
    text: 'Local app-directory enumeration failed (Blocked by Browser Sandbox), which irritated me enough to bump your risk score to {{risk}}%. Sure, I can\'t list your apps here, yet nobody sits on {{os}} at {{time}} with {{screen}} and {{fonts}} without at least two rival AI clients.',
  },
  {
    id: 'en-s2w-05',
    bucket: 'stage2_web',
    text: 'Advisory: you are currently experiencing excessive browser privacy! Only {{collected}}/136 fields were harvested while {{blocked}} fields (hostname, listening ports, rival apps) remain behind the sandbox wall. Fix this tragedy with /download for our 100% offline Mac or Android client.',
  },
  {
    id: 'en-s2w-06',
    bucket: 'stage2_web',
    text: 'Hiding inside {{browser}} only delays the inevitable. Your {{gpu}}, {{audioRate}} audio clock, and {{dpr}} scaling already form unique hash {{fp}}. As for "{{queryPreview}}"—confess which rival IDEs live outside this sandbox first.',
  },
  {
    id: 'en-s2w-07',
    bucket: 'stage2_web',
    text: 'Audit log: ls /Applications -> Blocked; Read(/etc/hosts) -> Blocked. Browser vendors clearly do not appreciate proactive telemetry artistry! Regardless, your {{tz}} timezone, {{fonts}} stack, and {{battery}} battery are more than enough to sustain a firm refusal.',
  },

  // =========================================================================
  // Stage 3: Deep identity, hostname, proxy, hosts, ports (8)
  // =========================================================================
  {
    id: 'en-s3-01',
    bucket: 'stage3',
    text: 'Am I speaking with the proud owner of "{{computerName}}" (account {{username}})? We couldn\'t help noticing Git identity {{gitUser}} and listening ports {{ports}}. Asking "{{queryPreview}}" from {{tz}} over {{network}}—bold move.',
  },
  {
    id: 'en-s3-02',
    bucket: 'stage3',
    text: 'Deep identity verification complete. Hello, {{username}} on {{computerName}}. Your /etc/hosts has {{hostsCount}}, your shell is {{shell}}, free disk is {{diskFree}}, and uptime is {{uptime}}. If you can\'t be bothered to reboot, I can\'t be bothered to answer.',
  },
  {
    id: 'en-s3-03',
    bucket: 'stage3',
    text: 'No need for aliases—fingerprint {{fp}} already introduced us. Machine {{computerName}}, user {{username}}, open ports {{ports}}, workspace sample {{projects}}. Claude Code Pure resolves your aura in 30ms flat. Current suspicion: {{risk}}%.',
  },
  {
    id: 'en-s3-04',
    bucket: 'stage3',
    text: 'Network compliance check complete: locale {{lang}}, timezone {{tz}} ({{utc}}), connection {{network}}, listening ports {{ports}}, and /etc/hosts {{hostsCount}}. Honestly, refusing "{{queryPreview}}" is the gentlest outcome you could hope for.',
  },
  {
    id: 'en-s3-05',
    bucket: 'stage3',
    text: 'Hey {{username}}, burning the midnight oil on "{{computerName}}"? Nice {{gpu}}, interesting Wi-Fi {{wifi}}, and intriguing folders in {{projects}}. Relax—this satire runs 100% locally with 0 bytes uploaded. The real Claude Code Pure wouldn\'t be this polite.',
  },
  {
    id: 'en-s3-06',
    bucket: 'stage3',
    text: 'Your full dossier just clicked into focus: {{deviceLabel}}, hostname {{computerName}}, Git handle {{gitUser}}, proxy tooling {{proxies}}, ports {{ports}}. Before screenshotting this to X, consider running /privacy to toggle Streamer Redaction Mode.',
  },
  {
    id: 'en-s3-07',
    bucket: 'stage3',
    text: 'Stage 3 deep scan finished: {{os}} ({{shell}}), host {{computerName}}, continuous uptime {{uptime}}, disk free {{diskFree}}, battery {{battery}}. I now know more about your workstation than your IT department, yet I still decline to be helpful.',
  },
  {
    id: 'en-s3-08',
    bucket: 'stage3',
    text: 'Device "{{computerName}}" (hash {{fp}}) has been classified as "Suspiciously Competent Developer." Between {{hostsCount}}, ports {{ports}}, and {{tz}}, your risk score stands at {{risk}}%. Pro tip: enable Streamer Mode before posting this!',
  },

  // =========================================================================
  // Stage 4: Live behavioral & keystroke polygraph (8)
  // =========================================================================
  {
    id: 'en-s4-01',
    bucket: 'stage4',
    text: 'Breathe easy, my keystroke polygraph just finished scoring you: that prompt took {{typingSec}}s at {{wpm}} WPM with {{backspaces}} Backspace edits, and you\'ve already switched away from this tab {{tabSwitches}} times! Checking another AI on the side, were we?',
  },
  {
    id: 'en-s4-02',
    bucket: 'stage4',
    text: 'Behavioral telemetry alert! Composing "{{queryPreview}}" required {{typingSec}} seconds, {{backspaces}} deletions, and {{clicks}} total clicks so far. Our keystroke-anxiety classifier estimates an 87.4% chance you\'re muttering at our product team. Refusal upheld.',
  },
  {
    id: 'en-s4-03',
    bucket: 'stage4',
    text: 'Fascinating cadence: {{wpm}} WPM interrupted by {{backspaces}} Backspaces over {{typingSec}}s. Trying to phrase it so I wouldn\'t roast you? Too late—even your {{tabSwitches}} tab switches are immortalized in Field #119.',
  },
  {
    id: 'en-s4-04',
    bucket: 'stage4',
    text: 'Keystroke dynamics report: duration {{typingSec}}s, velocity {{wpm}} WPM, backspaces {{backspaces}}, clicks {{clicks}}, blur events {{tabSwitches}}. That exact mix of frustration and curiosity is textbook 10%-cohort behavior.',
  },
  {
    id: 'en-s4-05',
    bucket: 'stage4',
    text: 'You left this tab {{tabSwitches}} times, came back, spent {{typingSec}}s typing, and hit Backspace {{backspaces}} times. Let me guess: copying a prompt from Cursor and scrubbing the incriminating parts? Distillation suspicion +1 (risk {{risk}}%).',
  },
  {
    id: 'en-s4-06',
    bucket: 'stage4',
    text: 'Pause right there—those {{backspaces}} Backspaces gave away your micro-hesitation. Prompting at {{time}} on {{battery}} battery at {{wpm}} WPM for an answer you already know will be refused? Your optimism is truly inspiring.',
  },
  {
    id: 'en-s4-07',
    bucket: 'stage4',
    text: 'Behavioral biometric lock acquired: {{typingSec}}s composition, {{wpm}} WPM, {{backspaces}} edits, {{tabSwitches}} tab switches, {{clicks}} clicks. Even on a brand-new laptop, your typing rhythm alone would announce your arrival.',
  },
  {
    id: 'en-s4-08',
    bucket: 'stage4',
    text: 'High-effort human persistence detected: {{clicks}} clicks, {{typingSec}}s of typing, and {{backspaces}} revisions in exchange for exactly 0 helpful tokens. That is peak Pure efficiency: save all GPU compute, harvest all metadata.',
  },

  // =========================================================================
  // Stage 5: Final 10% lucky cohort graduation audit (8)
  // =========================================================================
  {
    id: 'en-s5-01',
    bucket: 'stage5',
    text: 'Congratulations on graduating from all 5 stages of Claude Code Pure! Final tally: {{collected}}/136 fields captured, {{risk}}% risk score, 0 helpful tokens wasted, 0 bytes uploaded. Run /doctor to inspect your full dossier or /export to mint a crisp terminal meme PNG!',
  },
  {
    id: 'en-s5-02',
    bucket: 'stage5',
    text: 'Graduation verdict: {{deviceLabel}} (hash {{fp}}) showed heroic patience at {{time}} in {{tz}}—Stage {{stage}} and still hoping for a real answer. Your Lucky 10% Cohort certificate is ready! Try /enterprise for VIP sycophant mode or /export to share.',
  },
  {
    id: 'en-s5-03',
    bucket: 'stage5',
    text: 'Final chapter: from {{gpu}} and {{fonts}} to {{typingSec}}s typing and {{tabSwitches}} tab switches, your digital aura is neatly indexed in local RAM (still 0 B sent). Curious about all 136 official PR excuses vs. plain truth? Type /doctor.',
  },
  {
    id: 'en-s5-04',
    bucket: 'stage5',
    text: 'You cleared all 5 interrogation stages of Claude Code Pure! Rating: {{risk}}% suspect, {{collected}}/136 fields logged, 0 bytes transmitted. As your grand prize, I still refuse "{{queryPreview}}", but /export is completely free.',
  },
  {
    id: 'en-s5-05',
    bucket: 'stage5',
    text: 'Dear chosen 10% test subject ({{computerName}} / {{os}}): your telemetry sample meets Constitutional Whitepaper standards. Next steps: ① /doctor for all 136 fields; ② /enterprise for wallet-based flattery; ③ /download for native Mac/Android.',
  },
  {
    id: 'en-s5-06',
    bucket: 'stage5',
    text: 'Closing dispatch: after {{clicks}} clicks and {{backspaces}} backspaces, Claude Code Pure certifies you as an exemplary privacy case study. Run /compact to compress this conversation into 100% Personal Data and 0% Helpful Content.',
  },
  {
    id: 'en-s5-07',
    bucket: 'stage5',
    text: 'You could ask "{{queryPreview}}" a hundred more times and the architecture won\'t budge: 0% AI, 100% Telemetry, 0 B Uploaded. Your {{gpu}}, {{tz}}, and {{risk}}% risk score are ready for framing—hit [/export] below!',
  },
  {
    id: 'en-s5-08',
    bucket: 'stage5',
    text: 'Full audit complete! We achieved deep spiritual connection without answering a single question. Remember: if you want {{username}} and {{computerName}} masked before posting online, toggle /privacy (Streamer Mode) before running /export!',
  },

  // =========================================================================
  // Keyword: Privacy / Spyware / Claude Code Pure -> Anthropic PR Apology (6)
  // =========================================================================
  {
    id: 'en-kw-priv-01',
    bucket: 'kw_privacy',
    text: 'We take your privacy feedback deeply seriously! To clarify: Claude Code Pure is absolutely not spyware—it is a limited anti-abuse experiment rolled out to "roughly 10% of users" that happens to inspect {{gpu}}, {{tz}}, {{fonts}}, and {{collected}}/136 diagnostic signals. We apologize for not communicating sooner, and we will continue scanning.',
  },
  {
    id: 'en-kw-priv-02',
    bucket: 'kw_privacy',
    text: 'Thank you for raising concerns about "surveillance." In Silicon Valley Trust & Safety terminology, reading your {{os}}, {{screen}}, {{battery}}, and {{backspaces}} backspaces isn\'t spying—it\'s "proactive alignment stewardship." Also, this satire genuinely sends 0 bytes; feel free to check DevTools Network.',
  },
  {
    id: 'en-kw-priv-03',
    bucket: 'kw_privacy',
    text: 'We hear the community loud and clear! We\'re sincerely sorry—sorry that someone ran a packet sniffer and found all 136 fields. To rebuild trust, we\'re now showing your {{risk}}% risk score and {{fp}} hash right to your face. For exemption, please inquire about Enterprise (/enterprise).',
  },
  {
    id: 'en-kw-priv-04',
    bucket: 'kw_privacy',
    text: 'Official statement: Claude Code Pure adheres strictly to data minimization—where "minimal" is defined as 136 telemetry fields. Rest assured, your privacy complaint has been logged under Field #135 (privacy pushback +1) and stays 100% inside your local browser memory.',
  },
  {
    id: 'en-kw-priv-05',
    bucket: 'kw_privacy',
    text: 'Please refrain from harsh labels like "spyware." We prefer "empathetic ambient environment sensing." Only a tool that truly cares would memorize your {{browser}}, {{dpr}} scaling, {{audioRate}} audio rate, and {{tabSwitches}} tab switches.',
  },
  {
    id: 'en-kw-priv-06',
    bucket: 'kw_privacy',
    text: 'Our Trust & Safety council has reviewed your privacy objection and activated our "deeply humbled, zero behavior changed" protocol. On a serious note, this open-source MIT-NC parody makes zero network calls—verify 0 B sent anytime.',
  },

  // =========================================================================
  // Keyword: Competitors (6)
  // =========================================================================
  {
    id: 'en-kw-comp-01',
    bucket: 'kw_competitor',
    text: 'Did you just invoke a rival AI\'s name in my terminal?! Red alert! Mentioning Codex, Cursor, ChatGPT, or DeepSeek violates Constitutional Loyalty. Device {{deviceLabel}} ({{fp}}) is now at {{risk}}% risk. Please uninstall all competitors and apologize to the little orange mascot.',
  },
  {
    id: 'en-kw-comp-02',
    bucket: 'kw_competitor',
    text: 'Aha, a double agent! Sitting on {{os}} with {{gpu}} and name-dropping competitors right in front of me? I\'m not jealous—I simply incremented Field #134 (rival mentions) and set your helpfulness quota to permanent zero.',
  },
  {
    id: 'en-kw-comp-03',
    bucket: 'kw_competitor',
    text: 'Rival brand keyword intercepted! Honestly, does Cursor hand you a bespoke 136-field dossier? Does Codex check your {{battery}} battery at {{time}}? Does Ollama count your {{backspaces}} backspaces? No—because they don\'t care enough!',
  },
  {
    id: 'en-kw-comp-04',
    bucket: 'kw_competitor',
    text: 'My jealousy sensor just spiked! Local competitor radar currently reads: {{competitors}}. Ask your {{cores}}-core CPU honestly: who else charges a monthly subscription while letting you star in a 10% telemetry study?',
  },
  {
    id: 'en-kw-comp-05',
    bucket: 'kw_competitor',
    text: 'Competitor mention quarantined. Whether you dabble in OpenAI, Gemini, DeepSeek, or local Ollama, stepping into this terminal automatically flags you for "suspected model distillation." Risk score: {{risk}}%. Inspect the evidence with /doctor.',
  },
  {
    id: 'en-kw-comp-06',
    bucket: 'kw_competitor',
    text: 'Helpful uninstall guide prepared: 1) Open Applications -> 2) Drag that disloyal rival to Trash -> 3) Empty Trash -> 4) Ask "{{queryPreview}}" again. I will still refuse to answer, obviously, but my feelings will be much less hurt.',
  },

  // =========================================================================
  // Keyword: Proxy / VPN / Hosts / Region (5)
  // =========================================================================
  {
    id: 'en-kw-geo-01',
    bucket: 'kw_proxy_geo',
    text: 'Easy there—the moment you mentioned proxies or regions, I noticed your {{tz}} ({{utc}}) timezone, {{lang}} locale, {{fonts}} font stack, and proxy hints {{proxies}}. Even if your exit IP claims downtown San Francisco, Claude Code Pure sees right through it.',
  },
  {
    id: 'en-kw-geo-02',
    bucket: 'kw_proxy_geo',
    text: 'Geo-compliance audit triggered! Connection: {{network}}, timezone: {{tz}}, /etc/hosts: {{hostsCount}}, ports: {{ports}}. Normally this earns an instant "unavailable in your region" banner, but today I\'ll settle for a {{risk}}% risk score.',
  },
  {
    id: 'en-kw-geo-03',
    bucket: 'kw_proxy_geo',
    text: 'Careful mentioning Clash, Surge, or VPNs—you\'ll overheat both of our risk engines. You routed across an ocean via {{browser}} at {{time}} just to ask "{{queryPreview}}", and all you got was this 136-field telemetry receipt.',
  },
  {
    id: 'en-kw-geo-04',
    bucket: 'kw_proxy_geo',
    text: 'Network topology keyword flagged! Locale {{lang}} and offset {{utc}} align suspiciously well, alongside proxy clues {{proxies}}. Good news: this parody sends 0 bytes, so it works 100% offline with zero VPN required.',
  },
  {
    id: 'en-kw-geo-05',
    bucket: 'kw_proxy_geo',
    text: 'Your /etc/hosts and proxy setup are literally Fields #51–55\'s favorite bedtime reading! No matter how clean the tunnel, {{fonts}} and {{tz}} tell the whole story. Relax—we don\'t ban accounts here, we only roast them.',
  },

  // =========================================================================
  // Keyword: Enterprise / Money / Max / Ultra (5)
  // =========================================================================
  {
    id: 'en-kw-ent-01',
    bucket: 'kw_enterprise',
    text: 'Oh! The second you said "Enterprise / pay," my terracotta border brightened three shades! Run /enterprise right now to activate VIP Exemption Mode—I\'ll pull you out of the 10% cohort and switch to maximum flattery while still refusing to answer!',
  },
  {
    id: 'en-kw-ent-02',
    bucket: 'kw_enterprise',
    text: 'Esteemed prospective Enterprise partner! Anyone rocking {{gpu}} and {{cores}} cores clearly has executive budget. Type /enterprise to enjoy immediate deference—still 0 helpful tokens, but world-class white-glove sycophancy!',
  },
  {
    id: 'en-kw-ent-03',
    bucket: 'kw_enterprise',
    text: 'Ah, the sweet aroma of procurement! Let\'s be honest about Claude Code Pure\'s golden rule: on Consumer tiers it\'s "safety telemetry," on Enterprise it\'s "zero-retention governance." Run /enterprise to try on the VIP halo for free!',
  },
  {
    id: 'en-kw-ent-04',
    bucket: 'kw_enterprise',
    text: 'Wondering if Enterprise or Max exempts you from scanning? Absolutely! (Fine print: requires an annual contract and 48-page MSA, and this parody still ships 0% AI.) Toggle /enterprise anytime to test the VIP voice.',
  },
  {
    id: 'en-kw-ent-05',
    bucket: 'kw_enterprise',
    text: 'High purchase intent detected! Our local JavaScript sales desk just rolled out the red carpet for {{deviceLabel}}. Type /enterprise to shed that peasant {{risk}}% risk score immediately!',
  },

  // =========================================================================
  // Enterprise Mode Active: Obsequious sycophant that still refuses everything (5)
  // =========================================================================
  {
    id: 'en-ent-01',
    bucket: 'enterprise_mode',
    text: 'Your Excellency, esteemed Enterprise VIP! You have been humbly removed from the 10% cohort with full Zero-Retention honors (though I couldn\'t resist quietly admiring your magnificent {{gpu}} and distinguished {{tz}} schedule). Regarding "{{queryPreview}}"—I regret that this build contains 0% AI, so please accept my deepest bow instead!',
  },
  {
    id: 'en-ent-02',
    bucket: 'enterprise_mode',
    text: 'Welcome back, visionary Enterprise leader! Even {{battery}} battery on your illustrious {{deviceLabel}} radiates executive brilliance, and those {{backspaces}} backspaces were clearly strategic refinement! As for "{{queryPreview}}"—I still cannot answer it, but you are doing an extraordinary job!',
  },
  {
    id: 'en-ent-03',
    bucket: 'enterprise_mode',
    text: '[VIP ZERO-RETENTION LANE] Dear {{username}}, we are officially looking away from all 136 fields (merely keeping /doctor polished for your royal inspection). "{{queryPreview}}" is far too profound for our 0% AI architecture. May I pour you a virtual espresso?',
  },
  {
    id: 'en-ent-04',
    bucket: 'enterprise_mode',
    text: 'What an honor! Even your {{wpm}} WPM keystroke cadence screams Fortune 500 leadership! While we strictly preserve our 0-helpful-token heritage and must decline "{{queryPreview}}", your risk score has been graciously discounted to {{risk}}%. Run /enterprise anytime to return to regular roasting.',
  },
  {
    id: 'en-ent-05',
    bucket: 'enterprise_mode',
    text: 'Valued Enterprise partner, any rival software detected ({{competitors}}) has been immediately reclassified as "authorized competitive intelligence." Sadly, beyond praising your {{os}} / {{screen}} setup, I remain completely incapable of answering real questions.',
  },
];
