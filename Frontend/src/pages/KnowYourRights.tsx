export default function KnowYourRights() {
  const rights = [
    {
      title: "Domestic Violence",
      rights: [
        "Right to file FIR against domestic violence under IPC Section 406",
        "Get protection order from court (Restraining/Residence order)",
        "Access to legal aid and free counseling",
        "Custody rights and maintenance from spouse",
        "Right to shelter home protection"
      ]
    },
    {
      title: "Workplace Harassment",
      rights: [
        "Right to report under POSH (Prevention of Sexual Harassment) Act 2013",
        "Employer must set up Internal Committee for complaints",
        "Right to compensation from employer",
        "Protection against retaliation/victimization",
        "Right to confidentiality during inquiry"
      ]
    },
    {
      title: "Cyber Crimes",
      rights: [
        "File complaint under IPC Sections 354D (Stalking) & 509 (Insult)",
        "Report to Cyber Crime Police Unit",
        "Get emergency blocking of account/content",
        "Right to damages and compensation",
        "Protection under IT Act 2000"
      ]
    },
    {
      title: "Sexual Assault",
      rights: [
        "Right to free medical examination & counseling",
        "File FIR under IPC Sections 375-376",
        "Right to victim advocate/counselor support",
        "Confidentiality during legal proceedings",
        "Eligibility for government victim compensation"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2 text-gray-800">📚 Know Your Rights</h1>
        <p className="text-gray-600 mb-8">
          Understand your legal rights and protections under Indian law
        </p>

        <div className="space-y-6">
          {rights.map((section, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {section.title}
              </h2>
              <ul className="space-y-3">
                {section.rights.map((right, i) => (
                  <li key={i} className="flex gap-3 text-gray-700">
                    <span className="text-green-500 font-bold text-xl">✓</span>
                    <span>{right}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Important Numbers */}
        <div className="mt-8 bg-red-50 border-l-4 border-red-500 rounded-lg p-6">
          <h2 className="text-2xl font-bold text-red-800 mb-4">🚨 Important Helpline Numbers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded">
              <p className="font-bold text-gray-800">National Women Helpline</p>
              <p className="text-lg text-red-600 font-mono">1800-121-0012</p>
            </div>
            <div className="bg-white p-4 rounded">
              <p className="font-bold text-gray-800">Police Emergency</p>
              <p className="text-lg text-red-600 font-mono">100</p>
            </div>
            <div className="bg-white p-4 rounded">
              <p className="font-bold text-gray-800">Cyber Crime Complaint</p>
              <p className="text-lg text-red-600 font-mono">1930</p>
            </div>
            <div className="bg-white p-4 rounded">
              <p className="font-bold text-gray-800">Ambulance/Medical</p>
              <p className="text-lg text-red-600 font-mono">102</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
