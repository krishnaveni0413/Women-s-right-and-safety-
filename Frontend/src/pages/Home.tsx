export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-orange-50">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 py-12 sm:py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-4">
            🛡️ Women Safety Platform
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Empowerment through Technology, Safety & Legal Awareness
          </p>
          <a
            href="/register"
            className="inline-block bg-gradient-to-r from-red-500 to-pink-500 text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition transform hover:scale-105"
          >
            Get Started Now →
          </a>
        </div>

        {/* Core Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* SOS Button */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-4xl mb-3">🚨</div>
            <h3 className="text-xl font-bold mb-2">Emergency SOS</h3>
            <p className="text-gray-600 text-sm">
              One-tap alert sends live location to trusted contacts and auto-calls police
            </p>
          </div>

          {/* Location Tracking */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-4xl mb-3">📍</div>
            <h3 className="text-xl font-bold mb-2">Live Location</h3>
            <p className="text-gray-600 text-sm">
              Real-time sharing with auto-enable during nights and panic mode tracking
            </p>
          </div>

          {/* Know Your Rights */}
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
            <div className="text-4xl mb-3">📚</div>
            <h3 className="text-xl font-bold mb-2">Know Your Rights</h3>
            <p className="text-gray-600 text-sm">
              Information on domestic violence, harassment, cyber crimes & sexual assault
            </p>
          </div>
        </div>

        {/* Secondary Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="text-3xl mb-2">⚖️</div>
            <h4 className="font-bold text-gray-800">Legal Help</h4>
            <p className="text-xs text-gray-600 mt-1">FIR & complaint filing guides</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="text-3xl mb-2">💬</div>
            <h4 className="font-bold text-gray-800">Community Forum</h4>
            <p className="text-xs text-gray-600 mt-1">Women-only verified community</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="text-3xl mb-2">🚩</div>
            <h4 className="font-bold text-gray-800">Area Reporting</h4>
            <p className="text-xs text-gray-600 mt-1">Mark unsafe locations</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="text-3xl mb-2">📑</div>
            <h4 className="font-bold text-gray-800">Evidence Locker</h4>
            <p className="text-xs text-gray-600 mt-1">Encrypted evidence storage</p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Why Women's Safety App?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-5xl mb-3">🔒</div>
              <h4 className="font-bold text-gray-800 mb-2">100% Private & Secure</h4>
              <p className="text-gray-600">
                End-to-end encrypted data. Your privacy is our priority.
              </p>
            </div>
            <div>
              <div className="text-5xl mb-3">👩‍⚖️</div>
              <h4 className="font-bold text-gray-800 mb-2">Legal Expert Support</h4>
              <p className="text-gray-600">
                Connected with verified women lawyers and NGOs.
              </p>
            </div>
            <div>
              <div className="text-5xl mb-3">🤝</div>
              <h4 className="font-bold text-gray-800 mb-2">Community Support</h4>
              <p className="text-gray-600">
                Share experiences, ask advice, get support from women like you.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-red-500 to-pink-500 rounded-xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-3">Stay Safe Today</h2>
          <p className="text-lg mb-6">
            Join thousands of women taking control of their safety
          </p>
          <a
            href="/register"
            className="inline-block bg-white text-red-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition"
          >
            Create Account Now
          </a>
        </div>
      </section>
    </div>
  )
}
