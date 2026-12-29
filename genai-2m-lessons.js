/* Pictorial Grade 9-10 Visual Guides strictly for 2 Months track (Modules 1.1 - 5.4) */
window.GENAI_2M_LESSONS = {
  '1.1': `
    <div class="pic-drawer" id="lesson-1-1" aria-hidden="true">
      <div class="pic-source">
        <span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 1.1</span>
        <span>AI &amp; Deep Learning Essentials</span>
      </div>

      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Two Types of AI: The Judge vs. The Artist</h5></div>
        <p class="pic-lead">Older AI only <strong>checks and sorts</strong> things it has seen before. <strong>Generative AI</strong> can <strong>create brand-new things</strong> — stories, pictures, music, videos, or computer code!</p>
        <div class="vs-wrap">
          <div class="vs-box">
            <span class="vs-tag">Traditional · Discriminative AI</span>
            <h6>🕵️ The Analyst (Security Guard)</h6>
            <svg class="vs-svg" viewBox="0 0 260 88" aria-label="Discriminative AI diagram">
              <rect x="8" y="20" width="68" height="48" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
              <text x="42" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Email /</text>
              <text x="42" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Payment</text>
              <line x1="78" y1="44" x2="96" y2="44" stroke="#0284c7" stroke-width="2.5"/>
              <polygon points="95,38 106,44 95,50" fill="#0284c7"/>
              <rect x="108" y="16" width="52" height="56" rx="10" fill="#0b2f52"/>
              <circle cx="134" cy="40" r="10" fill="none" stroke="#64e1df" stroke-width="2.5"/>
              <line x1="141" y1="47" x2="148" y2="54" stroke="#64e1df" stroke-width="2.5" stroke-linecap="round"/>
              <text x="134" y="65" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">CHECK</text>
              <line x1="162" y1="44" x2="180" y2="44" stroke="#0284c7" stroke-width="2.5"/>
              <polygon points="179,38 190,44 179,50" fill="#0284c7"/>
              <rect x="192" y="20" width="60" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
              <text x="222" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Real or</text>
              <text x="222" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Fake?</text>
            </svg>
            <p class="vs-mini"><strong>Examples:</strong> Spam filter, fraud alert, checking review mood.</p>
            <div class="vs-bubble">“Is this movie review happy or sad?”</div>
          </div>
          <div class="vs-badge">VS</div>
          <div class="vs-box gen">
            <span class="vs-tag">Modern · Generative AI</span>
            <h6>🎨 The Creator (Master Artist)</h6>
            <svg class="vs-svg" viewBox="0 0 260 88" aria-label="Generative AI diagram">
              <rect x="8" y="20" width="68" height="48" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/>
              <text x="42" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">Your</text>
              <text x="42" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#134e4a">Idea</text>
              <line x1="78" y1="44" x2="96" y2="44" stroke="#0d9488" stroke-width="2.5"/>
              <polygon points="95,38 106,44 95,50" fill="#0d9488"/>
              <rect x="108" y="16" width="52" height="56" rx="10" fill="#0f766e"/>
              <polygon points="134,26 138,37 149,38 140,45 143,56 134,50 125,56 128,45 119,38 130,37" fill="#64e1df"/>
              <text x="134" y="66" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">CREATE</text>
              <line x1="162" y1="44" x2="180" y2="44" stroke="#0d9488" stroke-width="2.5"/>
              <polygon points="179,38 190,44 179,50" fill="#0d9488"/>
              <rect x="192" y="20" width="60" height="48" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
              <text x="222" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Brand-New</text>
              <text x="222" y="55" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Output!</text>
            </svg>
            <p class="vs-mini"><strong>Examples:</strong> ChatGPT stories, AI art, code helpers.</p>
            <div class="vs-bubble">“Write a brand-new happy review!”</div>
          </div>
        </div>
      </div>

      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">2</span><h5>How a Neural Network Learns (Like Practicing Math!)</h5></div>
        <p class="pic-lead">A neural network is a web of tiny connected switches called <strong>neurons</strong>. When it guesses wrong, it adjusts its knobs a tiny bit until it gets really good!</p>
        <div class="tr-pipe">
          <div class="tr-box"><b>Layer 1</b><strong>Inputs</strong><small>Clues go in</small></div>
          <div class="tr-box"><b>Layer 2</b><strong>Hidden Brain</strong><small>Spots patterns</small></div>
          <div class="tr-box"><b>Step 3</b><strong>Guess!</strong><small>Predicts answer</small></div>
          <div class="tr-box"><b>Step 4</b><strong>Check Error</strong><small>How far off?</small></div>
          <div class="tr-box end"><b>Step 5</b><strong>Tune Knobs</strong><small>Smarter next try!</small></div>
        </div>
      </div>

      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">3</span><h5>The Secret Trick: Guess the Next Word!</h5></div>
        <div class="next-flow">
          <div class="nf-prompt">“The sky is<span>?</span>”</div>
          <div class="nf-arrow" aria-hidden="true">➜</div>
          <div class="nf-bars">
            <div class="nf-row"><span>blue</span><div class="nf-track"><div class="nf-fill" style="width:92%"></div></div><span>Likely</span></div>
            <div class="nf-row"><span>gray</span><div class="nf-track"><div class="nf-fill" style="width:68%"></div></div><span>Good</span></div>
            <div class="nf-row"><span>cloudy</span><div class="nf-track"><div class="nf-fill" style="width:55%"></div></div><span>Good</span></div>
            <div class="nf-row"><span>purple</span><div class="nf-track"><div class="nf-fill low" style="width:12%"></div></div><span>Rare</span></div>
          </div>
        </div>
      </div>

      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">4</span><h5>How Text AI Grew Up (3 Easy Steps)</h5></div>
        <div class="tl-grid">
          <div class="tl-card"><span class="tl-yr">1950s–60s</span><h6>Rule Robots (ELIZA)</h6><p>Followed fixed scripts with zero true understanding.</p><div class="tl-limit">⚠ Rigid rules only</div></div>
          <div class="tl-card"><span class="tl-yr">1980s–90s</span><h6>Word-Math (N-grams)</h6><p>Looked only 1–2 words behind to guess the next word.</p><div class="tl-limit">⚠ Forgets long sentences</div></div>
          <div class="tl-card nn"><span class="tl-yr">2000s–10s</span><h6>RNNs &amp; LSTMs</h6><p>Added memory doors (Keep · Forget · Share) for smarter text.</p><div class="tl-limit">⚠ Slow, 1 word at a time</div></div>
        </div>
      </div>

      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">5</span><h5>Quick Flashcards + Temperature Dial</h5></div>
        <div class="fc-words">
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🧠</span><strong>LLM</strong></div><p>Huge neural network trained on tons of text.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">📚</span><strong>Pre-training</strong></div><p>Learning general language from books &amp; web.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🎯</span><strong>Fine-tuning</strong></div><p>Extra training for one special job.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">💬</span><strong>Inference</strong></div><p>Using the trained AI to answer you right now.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">⌨️</span><strong>Prompt</strong></div><p>The question or command you type in.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🌡️</span><strong>Temperature</strong></div><p>Creativity dial: low = exact, high = creative.</p></div>
        </div>
        <div class="temp-meter">
          <div class="temp-bar"></div>
          <div class="temp-labels"><span>❄️ 0.0 · Safe &amp; Exact</span><span>⚖️ 0.7 · Balanced</span><span>🔥 1.0+ · Very Creative</span></div>
        </div>
      </div>
    </div>
  `,

  '1.2': `
    <div class="pic-drawer" id="lesson-1-2" aria-hidden="true">
      <div class="pic-source">
        <span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 1.2</span>
        <span>How Transformers Read, Understand &amp; Connect Words</span>
      </div>

      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Tokenisation: Chopping Words into LEGO Pieces</h5></div>
        <p class="pic-lead">Computers cannot read letters directly like humans. First, AI chops every sentence into bite-sized reusable chunks called <strong>tokens</strong> and assigns each chunk a secret ID number.</p>
        <div class="tok-row">
          <span class="tok-src">“Unbelievable”</span><span class="tok-arr">➜</span>
          <span class="tok-chip c1">Un<span class="tok-id">#141</span></span>
          <span class="tok-chip c2">believ<span class="tok-id">#892</span></span>
          <span class="tok-chip c3">able<span class="tok-id">#305</span></span>
        </div>
        <div class="tok-row" style="margin-bottom:0">
          <span class="tok-src">“I love AI!”</span><span class="tok-arr">➜</span>
          <span class="tok-chip c2">I<span class="tok-id">#40</span></span>
          <span class="tok-chip c1">love<span class="tok-id">#512</span></span>
          <span class="tok-chip c4">AI<span class="tok-id">#907</span></span>
          <span class="tok-chip c3">!<span class="tok-id">#12</span></span>
        </div>
      </div>

      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">2</span><h5>Embeddings: Giving Every Word a Map Address</h5></div>
        <p class="pic-lead">Each token turns into a list of numbers — like <strong>GPS coordinates on a giant Meaning Map</strong>. Words that mean similar things live right next door to each other!</p>
        <svg class="vs-svg" viewBox="0 0 640 210" aria-label="Word Embeddings Meaning Map">
          <rect x="0" y="0" width="640" height="210" fill="#f8fbff"/>
          <g stroke="#e2ecf5" stroke-width="1">
            <line x1="0" y1="52" x2="640" y2="52"/><line x1="0" y1="105" x2="640" y2="105"/><line x1="0" y1="158" x2="640" y2="158"/>
            <line x1="128" y1="0" x2="128" y2="210"/><line x1="256" y1="0" x2="256" y2="210"/><line x1="384" y1="0" x2="384" y2="210"/><line x1="512" y1="0" x2="512" y2="210"/>
          </g>
          <ellipse cx="135" cy="95" rx="88" ry="62" fill="#ccfbf1" fill-opacity="0.55" stroke="#0d9488" stroke-dasharray="5,4" stroke-width="1.5"/>
          <text x="135" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#065f46">PETS NEIGHBORHOOD</text>
          <circle cx="96" cy="94" r="7" fill="#0d9488"/><text x="96" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="#0b2f52">dog</text>
          <circle cx="145" cy="79" r="7" fill="#0d9488"/><text x="145" y="99" text-anchor="middle" font-size="12" font-weight="700" fill="#0b2f52">puppy</text>
          <circle cx="172" cy="119" r="7" fill="#0d9488"/><text x="172" y="139" text-anchor="middle" font-size="12" font-weight="700" fill="#0b2f52">cat</text>
          <ellipse cx="350" cy="84" rx="84" ry="54" fill="#e0e7ff" fill-opacity="0.65" stroke="#4f46e5" stroke-dasharray="5,4" stroke-width="1.5"/>
          <text x="350" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">ROYALTY</text>
          <circle cx="318" cy="88" r="7" fill="#4f46e5"/><text x="318" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#0b2f52">king</text>
          <circle cx="384" cy="88" r="7" fill="#4f46e5"/><text x="384" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#0b2f52">queen</text>
          <line x1="326" y1="88" x2="374" y2="88" stroke="#4f46e5" stroke-width="1.8" stroke-dasharray="3,2"/>
          <ellipse cx="536" cy="138" rx="76" ry="52" fill="#e0f2fe" fill-opacity="0.7" stroke="#0284c7" stroke-dasharray="5,4" stroke-width="1.5"/>
          <text x="536" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#075985">VEHICLES</text>
          <circle cx="508" cy="140" r="7" fill="#0284c7"/><text x="508" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#0b2f52">car</text>
          <circle cx="564" cy="140" r="7" fill="#0284c7"/><text x="564" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#0b2f52">bus</text>
        </svg>
        <div class="eq-pill"><span>🧠 Fun Map Math:</span> <span>king − man + woman ≈ <strong>queen</strong></span></div>
      </div>

      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">3</span><h5>Positional Encoding: Number Tags Keep Word Order!</h5></div>
        <p class="pic-lead">A Transformer reads <strong>every word at the same time</strong>. So it pins a seat number onto every token so order isn’t lost.</p>
        <div class="pos-cmp">
          <div class="pos-card">
            <div style="font-size:11px;font-weight:800;color:#475569;text-transform:uppercase;">Sentence A</div>
            <div class="pos-tiles"><span class="pos-tile"><b>1</b> Dog</span><span class="pos-tile"><b>2</b> chases</span><span class="pos-tile"><b>3</b> cat</span></div>
            <p class="vs-mini">🐶 The <strong>dog</strong> is running after the cat.</p>
          </div>
          <div class="pos-card alt">
            <div style="font-size:11px;font-weight:800;color:#065f46;text-transform:uppercase;">Sentence B</div>
            <div class="pos-tiles"><span class="pos-tile"><b>1</b> Cat</span><span class="pos-tile"><b>2</b> chases</span><span class="pos-tile"><b>3</b> dog</span></div>
            <p class="vs-mini">🐱 Now the <strong>cat</strong> is running after the dog!</p>
          </div>
        </div>
      </div>

      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">4</span><h5>Self-Attention: Shining a Spotlight on Helper Words</h5></div>
        <svg class="vs-svg" viewBox="0 0 640 165" aria-label="Self-Attention arc diagram">
          <rect x="0" y="0" width="640" height="165" fill="#f8fbff"/>
          <path d="M 432 96 Q 272 6 112 96" fill="none" stroke="#0d9488" stroke-width="5" stroke-linecap="round"/>
          <text x="272" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#065f46">HIGH ATTENTION (90%) — “it” = dog!</text>
          <path d="M 432 96 Q 350 64 268 96" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,4"/>
          <text x="350" y="74" text-anchor="middle" font-size="10" font-weight="700" fill="#64748b">low (8%)</text>
          <g font-family="Inter,Segoe UI,Arial,sans-serif" font-size="13.5" font-weight="750" text-anchor="middle">
            <rect x="20" y="98" width="52" height="38" rx="9" fill="#fff" stroke="#cbd5e1"/><text x="46" y="122" fill="#334155">The</text>
            <rect x="80" y="98" width="64" height="38" rx="9" fill="#ccfbf1" stroke="#0d9488" stroke-width="2.5"/><text x="112" y="122" fill="#065f46">dog</text>
            <rect x="152" y="98" width="80" height="38" rx="9" fill="#fff" stroke="#cbd5e1"/><text x="192" y="122" fill="#334155">crossed</text>
            <rect x="240" y="98" width="60" height="38" rx="9" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/><text x="270" y="122" fill="#475569">road</text>
            <rect x="308" y="98" width="86" height="38" rx="9" fill="#fff" stroke="#cbd5e1"/><text x="351" y="122" fill="#334155">because</text>
            <rect x="402" y="98" width="56" height="38" rx="9" fill="#0b2f52"/><text x="430" y="122" fill="#64e1df">it</text>
            <rect x="466" y="98" width="62" height="38" rx="9" fill="#fff" stroke="#cbd5e1"/><text x="497" y="122" fill="#334155">was</text>
            <rect x="536" y="98" width="84" height="38" rx="9" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><text x="578" y="122" fill="#075985">tired.</text>
          </g>
          <text x="320" y="154" text-anchor="middle" font-size="11" font-weight="650" fill="#475569">Multiple “Attention Heads” read together — grammar, pronouns, and mood!</text>
        </svg>
      </div>

      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">5</span><h5>The Whole Transformer in One Glance</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Step 1</b><strong>Your Words</strong><small>Sentence typed in</small></div>
          <div class="tr-box"><b>Step 2</b><strong>Tokens</strong><small>LEGO chunks + IDs</small></div>
          <div class="tr-box"><b>Step 3</b><strong>Map + Order</strong><small>Embeddings + Position #</small></div>
          <div class="tr-box"><b>Step 4</b><strong>Attention Stack</strong><small>Connects clues in layers</small></div>
          <div class="tr-box end"><b>Step 5</b><strong>Output!</strong><small>Best next word</small></div>
        </div>
      </div>
    </div>
  `,

  '1.3': `
    <div class="pic-drawer" id="lesson-1-3" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 1.3</span><span>Picking the Right AI Model</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Meet the 4 Big AI Model Families (Like Choosing a Vehicle!)</h5></div>
        <p class="pic-lead">You wouldn’t ride a sports car to haul bricks! Every AI model has different strengths in <strong>cost, speed, privacy, and brain power</strong>.</p>
        <div class="fc-words">
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🚗</span><strong>GPT (OpenAI)</strong></div><p>Strong all-rounder for chatting, coding, reasoning, and images.</p><small>Closed API · Easy start</small></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🚀</span><strong>Gemini (Google)</strong></div><p>Built for text, photos, videos &amp; very long documents together.</p><small>Closed API · Huge memory</small></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🏠</span><strong>LLaMA (Meta)</strong></div><p>Open-weight! You can download it and run privately on your own computer.</p><small>Open · Max privacy</small></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🏍️</span><strong>Mistral</strong></div><p>Fast, compact open models great for quick tasks and lower cost.</p><small>Open · Super fast</small></div>
        </div>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">2</span><h5>The 3-Corner Choice Triangle</h5></div>
        <div class="tl-grid">
          <div class="tl-card"><span class="tl-yr">Corner 1</span><h6>💰 Low Cost &amp; Fast</h6><p>Pick a <strong>small model</strong> for simple FAQs, sorting emails, or quick summaries.</p></div>
          <div class="tl-card nn"><span class="tl-yr">Corner 2</span><h6>🧠 Smart &amp; Careful</h6><p>Pick a <strong>large model</strong> for tricky math, code bugs, or big reports.</p></div>
          <div class="tl-card"><span class="tl-yr">Corner 3</span><h6>🔒 Private Data</h6><p>Pick an <strong>open model (LLaMA/Mistral)</strong> when data must stay inside your building!</p></div>
        </div>
      </div>
    </div>
  `,

  '2.1': `
    <div class="pic-drawer" id="lesson-2-1" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 2.1</span><span>Advanced Prompt Engineering</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Weak Prompt vs. Super Prompt</h5></div>
        <div class="vs-wrap">
          <div class="vs-box">
            <span class="vs-tag">😕 Vague Prompt</span>
            <h6>What most beginners type</h6>
            <div class="vs-bubble">“Tell me about photosynthesis.”</div>
            <p class="vs-mini">AI guesses your age, length, and format — often too long or boring!</p>
          </div>
          <div class="vs-badge">➜</div>
          <div class="vs-box gen">
            <span class="vs-tag">🌟 Structured Prompt</span>
            <h6>Clear like giving a recipe</h6>
            <div class="vs-bubble">“Act as a science teacher. Explain photosynthesis to a 9th grader in 4 bullet points using a kitchen analogy. If unsure, say so.”</div>
            <p class="vs-mini">Exact tone, exact audience, exact length, safe rule!</p>
          </div>
        </div>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">2</span><h5>The 4-Block Pro Prompt Formula</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Block 1</b><strong>Role</strong><small>Who is AI?</small></div>
          <div class="tr-box"><b>Block 2</b><strong>Task + Context</strong><small>Facts &amp; docs to use</small></div>
          <div class="tr-box"><b>Block 3</b><strong>Tool / Format</strong><small>JSON, table, bullets</small></div>
          <div class="tr-box"><b>Block 4</b><strong>Safety Rule</strong><small>“Say I don’t know”</small></div>
          <div class="tr-box end"><b>Result</b><strong>Reliable!</strong><small>Same quality every time</small></div>
        </div>
        <div class="nf-super"><span>🔧 Tool-Calling Prompt</span><span>📖 Read-Only-From-Docs Prompt</span><span>🛡️ Hack-Blocking Safety Prompt</span></div>
      </div>
    </div>
  `,

  '2.2': `
    <div class="pic-drawer" id="lesson-2-2" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 2.2</span><span>RAG Fundamentals (Open-Book Exam!)</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Think of RAG Like an Open-Book Exam!</h5></div>
        <div class="vs-wrap">
          <div class="vs-box">
            <span class="vs-tag">Normal AI</span>
            <h6>Closed-Book Test</h6>
            <p class="vs-mini">Answers only from old memory. It can’t read your school notes or new rulebooks — so it sometimes guesses wrong!</p>
          </div>
          <div class="vs-badge">VS</div>
          <div class="vs-box gen">
            <span class="vs-tag">RAG AI</span>
            <h6>Open-Book Test with Sticky Notes</h6>
            <p class="vs-mini">First looks up the <strong>exact right page</strong> in your notes, then answers using that page — AND tells you which page it read!</p>
          </div>
        </div>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">2</span><h5>5 Easy Steps Inside Every RAG System</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Step 1</b><strong>Load Docs</strong><small>PDFs, notes, SOPs</small></div>
          <div class="tr-box"><b>Step 2</b><strong>Chop (Chunk)</strong><small>Small neat cards</small></div>
          <div class="tr-box"><b>Step 3</b><strong>Vector DB</strong><small>Save Meaning Map #s</small></div>
          <div class="tr-box"><b>Step 4</b><strong>Find Top 3</strong><small>Match user question</small></div>
          <div class="tr-box end"><b>Step 5</b><strong>Answer + Cite</strong><small>Grounded facts!</small></div>
        </div>
      </div>
    </div>
  `,

  '2.3': `
    <div class="pic-drawer" id="lesson-2-3" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 2.3</span><span>Advanced RAG: Making Search Smarter</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Hybrid Search = Two Detectives Working Together!</h5></div>
        <div class="vs-wrap">
          <div class="vs-box"><span class="vs-tag">Detective A</span><h6>🔤 Exact Keyword Search</h6><p class="vs-mini">Finds exact codes, names, and numbers (like <code>ERR-404</code> or <code>Part #92</code>).</p></div>
          <div class="vs-badge">+</div>
          <div class="vs-box gen"><span class="vs-tag">Detective B</span><h6>🧭 Meaning (Vector) Search</h6><p class="vs-mini">Understands ideas even with different words (<em>“broken” ≈ “faulty”</em>).</p></div>
        </div>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">2</span><h5>Re-Ranking + Report Card (RAGAS-Style Grading)</h5></div>
        <p class="pic-lead">A <strong>Re-ranker</strong> acts like a smart judge — it takes the top 20 found pages and puts the <strong>BEST 3 right at the top</strong>!</p>
        <div class="nf-bars">
          <div class="nf-row"><span>Found Right?</span><div class="nf-track"><div class="nf-fill" style="width:90%"></div></div><span>Recall</span></div>
          <div class="nf-row"><span>True to Doc?</span><div class="nf-track"><div class="nf-fill" style="width:95%"></div></div><span>Faithful</span></div>
          <div class="nf-row"><span>On Topic?</span><div class="nf-track"><div class="nf-fill" style="width:88%"></div></div><span>Relevant</span></div>
        </div>
      </div>
    </div>
  `,

  '3.1': `
    <div class="pic-drawer" id="lesson-3-1" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 3.1</span><span>Prompt vs. RAG vs. Fine-Tuning</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Which One Should You Pick? (School Analogy!)</h5></div>
        <div class="tl-grid">
          <div class="tl-card"><span class="tl-yr">Easiest · Start Here</span><h6>1. Prompting</h6><p>Like giving <strong>clear instructions</strong> before a task.</p><div class="vs-bubble">Best for: tone, format, quick jobs</div></div>
          <div class="tl-card nn"><span class="tl-yr">Best for New Facts</span><h6>2. RAG (Open Book)</h6><p>Give AI a <strong>fresh library</strong> it checks anytime.</p><div class="vs-bubble">Best for: changing rules &amp; PDFs</div></div>
          <div class="tl-card"><span class="tl-yr">Deepest · Costs More</span><h6>3. Fine-Tuning</h6><p>Send AI to <strong>special coaching camp</strong> to learn a style or skill.</p><div class="vs-bubble">Best for: special style, tiny fast models</div></div>
        </div>
        <div class="eq-pill"><span>🏆 Golden Rule:</span> <span>Always try <strong>Prompt → RAG → Fine-Tune</strong> (in that order!)</span></div>
      </div>
    </div>
  `,

  '3.2': `
    <div class="pic-drawer" id="lesson-3-2" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 3.2</span><span>LoRA &amp; QLoRA (Smart Mini-Training!)</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Full Training vs. LoRA Adapter (Sticky-Note Trick!)</h5></div>
        <div class="vs-wrap">
          <div class="vs-box">
            <span class="vs-tag">Full Fine-Tuning</span>
            <h6>Rewriting the WHOLE Textbook</h6>
            <p class="vs-mini">Changes billions of numbers. Needs giant expensive computers and lots of electricity! 💸</p>
          </div>
          <div class="vs-badge">VS</div>
          <div class="vs-box gen">
            <span class="vs-tag">PEFT · LoRA</span>
            <h6>Adding Tiny Sticky Notes!</h6>
            <p class="vs-mini">Freezes the big brain and only trains a <strong>tiny add-on layer (&lt;1% size)</strong> — cheap, fast, and easy to swap!</p>
          </div>
        </div>
        <div class="eq-pill"><span>🧊 QLoRA Bonus:</span> <span>Squishes the big model down to <strong>4-bit size</strong> so it can train on a single home/lab GPU!</span></div>
      </div>
    </div>
  `,

  '3.3': `
    <div class="pic-drawer" id="lesson-3-3" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 3.3</span><span>Lab Sprint: Practice, Test &amp; Repeat!</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>The 4-Step Training Loop</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Step 1</b><strong>Clean Data</strong><small>Fix typos &amp; dupes</small></div>
          <div class="tr-box"><b>Step 2</b><strong>Split Test Set</strong><small>Save hidden quiz!</small></div>
          <div class="tr-box"><b>Step 3</b><strong>Train LoRA</strong><small>Watch error drop</small></div>
          <div class="tr-box"><b>Step 4</b><strong>Score vs Base</strong><small>Did it get better?</small></div>
          <div class="tr-box end"><b>Repeat!</b><strong>Iterate</strong><small>Fix weak examples</small></div>
        </div>
        <p class="pic-lead" style="margin:10px 0 0"><strong>Remember:</strong> Messy data = messy AI! 500 clean examples beat 5,000 sloppy ones every time.</p>
      </div>
    </div>
  `,

  '4.1': `
    <div class="pic-drawer" id="lesson-4-1" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 4.1</span><span>Vision-Language Models &amp; Image AI</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>AI Gets Eyes + Imagination!</h5></div>
        <div class="vs-wrap">
          <div class="vs-box">
            <span class="vs-tag">See &amp; Understand (VLM)</span>
            <h6>👁️ Picture ➜ Smart Text</h6>
            <svg class="vs-svg" viewBox="0 0 260 80" aria-label="Image to text diagram">
              <rect x="8" y="16" width="66" height="48" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
              <circle cx="28" cy="34" r="6" fill="#0284c7"/><polyline points="14,56 34,38 48,48 66,30" fill="none" stroke="#0284c7" stroke-width="2.5"/>
              <line x1="78" y1="40" x2="100" y2="40" stroke="#0284c7" stroke-width="2.5"/><polygon points="99,34 110,40 99,46" fill="#0284c7"/>
              <rect x="114" y="16" width="52" height="48" rx="10" fill="#0b2f52"/>
              <text x="140" y="44" text-anchor="middle" font-size="10" font-weight="800" fill="#64e1df">VLM</text>
              <line x1="170" y1="40" x2="192" y2="40" stroke="#0284c7" stroke-width="2.5"/><polygon points="191,34 202,40 191,46" fill="#0284c7"/>
              <rect x="205" y="16" width="48" height="48" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
              <text x="229" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Text</text>
            </svg>
            <p class="vs-mini">Reads bills, diagrams, X-rays, homework photos &amp; factory QC pictures.</p>
          </div>
          <div class="vs-badge">⇄</div>
          <div class="vs-box gen">
            <span class="vs-tag">Imagine &amp; Draw</span>
            <h6>🎨 Text ➜ Brand-New Picture</h6>
            <svg class="vs-svg" viewBox="0 0 260 80" aria-label="Text to image diagram">
              <rect x="8" y="16" width="66" height="48" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/>
              <text x="41" y="44" text-anchor="middle" font-size="10" font-weight="700" fill="#134e4a">Prompt</text>
              <line x1="78" y1="40" x2="100" y2="40" stroke="#0d9488" stroke-width="2.5"/><polygon points="99,34 110,40 99,46" fill="#0d9488"/>
              <rect x="114" y="16" width="52" height="48" rx="10" fill="#0f766e"/>
              <text x="140" y="44" text-anchor="middle" font-size="9.5" font-weight="800" fill="#64e1df">DIFFUSE</text>
              <line x1="170" y1="40" x2="192" y2="40" stroke="#0d9488" stroke-width="2.5"/><polygon points="191,34 202,40 191,46" fill="#0d9488"/>
              <rect x="205" y="16" width="48" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
              <circle cx="222" cy="34" r="5" fill="#d97706"/><polygon points="212,56 226,40 242,56" fill="#0d9488"/>
            </svg>
            <p class="vs-mini">Turns fuzzy static noise step-by-step into crisp posters, icons, or art.</p>
          </div>
        </div>
      </div>
    </div>
  `,

  '4.2': `
    <div class="pic-drawer" id="lesson-4-2" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 4.2</span><span>Agentic AI: From Chatbot to Doer!</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>How an AI Agent Works (Think → Act → Check!)</h5></div>
        <p class="pic-lead">A chatbot only <strong>talks</strong>. An <strong>AI Agent</strong> breaks a goal into steps, uses real tools (calculator, search, database), remembers progress, and double-checks its work!</p>
        <div class="tr-pipe">
          <div class="tr-box"><b>Step 1</b><strong>Goal</strong><small>Task from user</small></div>
          <div class="tr-box"><b>Step 2</b><strong>Plan</strong><small>Split into steps</small></div>
          <div class="tr-box"><b>Step 3</b><strong>Use Tools</strong><small>Search, API, code</small></div>
          <div class="tr-box"><b>Step 4</b><strong>Check + Memory</strong><small>Fix mistakes</small></div>
          <div class="tr-box end"><b>Done!</b><strong>Action</strong><small>Verified result</small></div>
        </div>
      </div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">2</span><h5>Multi-Agent Teamwork (LangGraph-Style Flow)</h5></div>
        <div class="tl-grid">
          <div class="tl-card"><span class="tl-yr">Agent 1</span><h6>🧭 Planner</h6><p>Breaks the big problem into a neat checklist.</p></div>
          <div class="tl-card nn"><span class="tl-yr">Agent 2</span><h6>🛠️ Worker</h6><p>Calls tools, fetches files &amp; builds the answer.</p></div>
          <div class="tl-card"><span class="tl-yr">Agent 3</span><h6>✅ Reviewer</h6><p>Checks accuracy &amp; asks human approval before risky actions!</p></div>
        </div>
      </div>
    </div>
  `,

  '5.1': `
    <div class="pic-drawer" id="lesson-5-1" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 5.1</span><span>Demo vs. Real Production AI</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>Toy School Project vs. Real-World App</h5></div>
        <div class="vs-wrap">
          <div class="vs-box"><span class="vs-tag">Prototype Demo</span><h6>Works Once on My Laptop</h6><p class="vs-mini">1 happy test case. Breaks on slow internet, weird typos, or 100 users at once!</p></div>
          <div class="vs-badge">➜</div>
          <div class="vs-box gen"><span class="vs-tag">Production System</span><h6>Works 24/7 for Everyone</h6><p class="vs-mini">Has <strong>retries, timeouts, backup plans, step limits, and logs</strong> so failures never crash users!</p></div>
        </div>
        <div class="nf-super"><span>🔁 Auto-Retry</span><span>⏱️ Timeout Cap</span><span>🛟 Backup Answer</span><span>📊 Live Logs</span></div>
      </div>
    </div>
  `,

  '5.2': `
    <div class="pic-drawer" id="lesson-5-2" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 5.2</span><span>Model Serving &amp; APIs (Restaurant Analogy!)</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>How Users Talk to Your AI Model</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Customer</b><strong>App / Website</strong><small>Sends request</small></div>
          <div class="tr-box"><b>Waiter</b><strong>FastAPI</strong><small>Delivers orders cleanly</small></div>
          <div class="tr-box"><b>Lunchbox</b><strong>Container</strong><small>Runs anywhere (Docker)</small></div>
          <div class="tr-box"><b>Fast Chef</b><strong>vLLM Engine</strong><small>Serves many at once</small></div>
          <div class="tr-box end"><b>Meter</b><strong>Monitor</strong><small>Speed &amp; uptime</small></div>
        </div>
        <p class="pic-lead" style="margin:10px 0 0"><strong>Containers</strong> pack your app like a lunchbox — so it runs the exact same way on your laptop, cloud, or factory server!</p>
      </div>
    </div>
  `,

  '5.3': `
    <div class="pic-drawer" id="lesson-5-3" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 5.3</span><span>Responsible &amp; Trusted GenAI</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>The 4 Safety Shields Every AI Needs</h5></div>
        <div class="fc-words">
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🛡️</span><strong>Guardrails</strong></div><p>Filters block rude, unsafe, or tricked (“jailbreak”) messages.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🔒</span><strong>Privacy Lock</strong></div><p>Hide phone numbers, passwords &amp; personal data before calling AI.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">🔎</span><strong>Fact Checking</strong></div><p>Demand citations and refuse guessing when answers aren’t in docs.</p></div>
          <div class="fw-card"><div class="fw-top"><span class="fw-ico">💰</span><strong>Cost &amp; Rules</strong></div><p>Track spending limits and write clear docs on what AI can/can’t do.</p></div>
        </div>
      </div>
    </div>
  `,

  '5.4': `
    <div class="pic-drawer" id="lesson-5-4" aria-hidden="true">
      <div class="pic-source"><span><strong>Easy Visual Guide (Grade 9–10 Level)</strong> — Module 5.4</span><span>Your Signature Capstone Build</span></div>
      <div class="pic-sec">
        <div class="pic-sec-head"><span class="pic-step-dot">1</span><h5>5-Step Capstone Journey (Idea to Real App!)</h5></div>
        <div class="tr-pipe">
          <div class="tr-box"><b>Step 1</b><strong>Pick Problem</strong><small>Health, Bank, Factory</small></div>
          <div class="tr-box"><b>Step 2</b><strong>Design Team</strong><small>Agents + tools map</small></div>
          <div class="tr-box"><b>Step 3</b><strong>Build Pipeline</strong><small>RAG + Logic + Safety</small></div>
          <div class="tr-box"><b>Step 4</b><strong>Test &amp; Score</strong><small>Accuracy &amp; speed</small></div>
          <div class="tr-box end"><b>Step 5</b><strong>Demo &amp; Report</strong><small>Live app you own!</small></div>
        </div>
        <p class="pic-lead" style="margin:10px 0 0">You finish with a <strong>real working project</strong> you can proudly show to teachers, teams, or future employers — not just slide notes!</p>
      </div>
    </div>
  `
};
