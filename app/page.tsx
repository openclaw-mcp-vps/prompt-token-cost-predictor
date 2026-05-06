export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          AI Cost Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Predict AI Prompt Costs<br />
          <span className="text-[#58a6ff]">Before You Run Them</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Paste your prompt, instantly see token counts and estimated costs across OpenAI, Anthropic, and Google models. Stop guessing — start optimizing.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Access — $19/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. Instant access after payment.</p>

        {/* Demo preview */}
        <div className="mt-12 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <p className="text-xs text-[#8b949e] uppercase tracking-widest mb-3">Live Preview</p>
          <div className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4 mb-4">
            <p className="text-[#8b949e] text-sm italic">"Summarize the following article in 3 bullet points and suggest a catchy headline..."</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { model: "GPT-4o", tokens: "312", cost: "$0.0016" },
              { model: "Claude 3.5", tokens: "298", cost: "$0.0009" },
              { model: "Gemini 1.5", tokens: "305", cost: "$0.0005" }
            ].map((r) => (
              <div key={r.model} className="bg-[#0d1117] border border-[#30363d] rounded-lg p-3 text-center">
                <p className="text-[#58a6ff] text-xs font-semibold mb-1">{r.model}</p>
                <p className="text-white font-bold text-lg">{r.tokens}</p>
                <p className="text-[#8b949e] text-xs">tokens</p>
                <p className="text-green-400 text-sm font-semibold mt-1">{r.cost}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">/month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited prompt analysis",
              "OpenAI, Anthropic & Google models",
              "Real-time token counting",
              "Cost comparison across models",
              "API access included",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg text-sm transition-colors"
          >
            Start Now — $19/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which AI models are supported?",
              a: "We support all major OpenAI models (GPT-4o, GPT-4, GPT-3.5), Anthropic Claude models (Claude 3.5 Sonnet, Haiku, Opus), and Google Gemini models (1.5 Pro, Flash)."
            },
            {
              q: "How accurate are the token estimates?",
              a: "We use the same tokenization libraries as the model providers (tiktoken for OpenAI, official tokenizers for Anthropic and Google), so estimates are highly accurate — typically within 1-2 tokens."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold mb-2">{item.q}</p>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} Prompt Token Cost Predictor. All rights reserved.
      </footer>
    </main>
  );
}
