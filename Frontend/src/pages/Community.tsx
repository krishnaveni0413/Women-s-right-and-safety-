import { useState } from 'react'
import useAuthStore from '../store/authStore'

interface Article {
  id: string
  author: string
  title: string
  content: string
  date: string
  category: string
  likes: number
  isLiked: boolean
}

export default function Community() {
  const { user } = useAuthStore()
  const [articles, setArticles] = useState<Article[]>([
    {
      id: '1',
      author: 'Priya Sharma',
      title: 'How I Found Courage to Speak Up',
      content: `I was facing workplace harassment for months. I felt isolated and scared to report it. Then I discovered this Women Safety App. The SOS button gave me confidence knowing help was just one click away. The legal resources section helped me understand my rights and the complaint process. I reported the incident to HR with proper documentation, and today I work in a safe environment. This app was my support system when I needed it most.`,
      date: '2026-01-28',
      category: 'Workplace Safety',
      likes: 234,
      isLiked: false,
    },
    {
      id: '2',
      author: 'Anjali Patel',
      title: 'Breaking the Silence - My Domestic Safety Journey',
      content: `I was in an unsafe relationship but didn't know how to escape. The community forum helped me realize I wasn't alone. Reading other women's experiences gave me strength. The location tracking feature became my safety net. I could share my location with trusted friends. Eventually, I sought help from local NGOs (details in the app) and moved to safety. This app connected me with resources and people who understood my situation. Today, I'm free and helping others.`,
      date: '2026-01-25',
      category: 'Domestic Safety',
      likes: 456,
      isLiked: false,
    },
    {
      id: '3',
      author: 'Meera Krishnan',
      title: 'Street Safety: Small Steps, Big Difference',
      content: `Being a college student traveling alone, I was constantly anxious. The SOS button and emergency contact feature made me feel secure. I added my parents and best friend as emergency contacts. On a scary evening, a stranger followed me, and I was able to hit the SOS button discreetly. My friend immediately called the police. The app's incident recording feature helped with the FIR. Now I travel with confidence knowing help is always accessible.`,
      date: '2026-01-22',
      category: 'Personal Safety',
      likes: 567,
      isLiked: false,
    },
    {
      id: '4',
      author: 'Divya Singh',
      title: 'Knowing My Rights Changed Everything',
      content: `I never knew about Section 498A or the various legal protections available to women in India. The "Know Your Rights" section of this app is comprehensive and easy to understand. It has information about harassment, dowry, workplace rights, and more. When I faced dowry-related harassment, I used the exact sections mentioned here to file a complaint. The app also has contact details of legal aid organizations. Knowledge truly is power!`,
      date: '2026-01-20',
      category: 'Legal Awareness',
      likes: 342,
      isLiked: false,
    },
    {
      id: '5',
      author: 'Sneha Desai',
      title: 'Community Support Saved My Life',
      content: `I felt completely lost after an assault. Medical reports, legal processes, counseling - everything felt overwhelming. The community forum became my safe space. Women shared their recovery stories, recommended counselors, and explained the medical/legal procedures. The app's resources section connected me with trauma counseling services. With the community's support and professional help, I'm slowly healing. The forum members check on me regularly. We're not just users; we're sisters looking out for each other.`,
      date: '2026-01-18',
      category: 'Mental Health & Recovery',
      likes: 789,
      isLiked: false,
    },
    {
      id: '6',
      author: 'Neha Gupta',
      title: 'Teaching My Daughter About Safety',
      content: `As a mother, I was concerned about my teenage daughter's safety. Instead of restricting her freedom, I taught her to use this app. The location sharing feature helped us build trust - she knows I can see where she is during late nights, and I don't constantly call. The legal education section helped me explain her rights to her. We both learned about safety precautions together. This app turned a potential conflict into a bonding experience centered on safety and responsibility.`,
      date: '2026-01-15',
      category: 'Parenting & Youth Safety',
      likes: 423,
      isLiked: false,
    },
  ])

  const [showNewArticle, setShowNewArticle] = useState(false)
  const [newArticle, setNewArticle] = useState({
    title: '',
    content: '',
    category: 'Personal Safety',
  })

  const handlePostArticle = () => {
    if (newArticle.title && newArticle.content) {
      const article: Article = {
        id: Date.now().toString(),
        author: user?.name || 'Anonymous',
        title: newArticle.title,
        content: newArticle.content,
        date: new Date().toISOString().split('T')[0],
        category: newArticle.category,
        likes: 0,
        isLiked: false,
      }
      setArticles([article, ...articles])
      setNewArticle({ title: '', content: '', category: 'Personal Safety' })
      setShowNewArticle(false)
      alert('Article posted successfully! Thank you for sharing your story.')
    }
  }

  const toggleLike = (id: string) => {
    setArticles(
      articles.map((article) =>
        article.id === id
          ? {
              ...article,
              isLiked: !article.isLiked,
              likes: article.isLiked ? article.likes - 1 : article.likes + 1,
            }
          : article
      )
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-purple-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">💬 Safe Community</h1>
          <p className="text-gray-600">
            Share your stories, learn from others, and find strength in community
          </p>
        </div>

        {/* Post New Article Button */}
        <button
          onClick={() => setShowNewArticle(!showNewArticle)}
          className="w-full mb-8 bg-gradient-to-r from-pink-500 to-rose-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
        >
          {showNewArticle ? '✕ Close' : '✍️ Share Your Story'}
        </button>

        {/* New Article Form */}
        {showNewArticle && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8 border-2 border-pink-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Share Your Experience</h2>
            <p className="text-gray-600 text-sm mb-4">
              Your story can inspire and help other women. Feel free to share how this app or community helped you.
            </p>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Article Title (e.g., How I overcame workplace harassment)"
                value={newArticle.title}
                onChange={(e) => setNewArticle({ ...newArticle, title: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
              />

              <select
                value={newArticle.category}
                onChange={(e) => setNewArticle({ ...newArticle, category: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500"
              >
                <option>Personal Safety</option>
                <option>Workplace Safety</option>
                <option>Domestic Safety</option>
                <option>Legal Awareness</option>
                <option>Mental Health & Recovery</option>
                <option>Parenting & Youth Safety</option>
                <option>Other</option>
              </select>

              <textarea
                placeholder="Share your story... (Be specific about how the app or community helped you)"
                value={newArticle.content}
                onChange={(e) => setNewArticle({ ...newArticle, content: e.target.value })}
                rows={6}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 resize-none"
              />

              <div className="flex gap-3">
                <button
                  onClick={handlePostArticle}
                  className="flex-1 bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg font-semibold transition-colors"
                >
                  Post Article
                </button>
                <button
                  onClick={() => setShowNewArticle(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Articles Grid */}
        <div className="space-y-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              {/* Article Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{article.title}</h2>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="font-semibold">👤 {article.author}</span>
                    <span>📅 {new Date(article.date).toLocaleDateString()}</span>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {article.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Article Content */}
              <p className="text-gray-700 leading-relaxed mb-6 text-justify">{article.content}</p>

              {/* Article Footer */}
              <div className="flex items-center gap-6 pt-4 border-t border-gray-200">
                <button
                  onClick={() => toggleLike(article.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
                    article.isLiked
                      ? 'bg-pink-100 text-pink-600'
                      : 'bg-gray-100 text-gray-600 hover:bg-pink-50'
                  }`}
                >
                  {article.isLiked ? '❤️' : '🤍'} {article.likes} Likes
                </button>

                <button className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-600 rounded-lg font-semibold hover:bg-blue-200 transition-colors">
                  💬 Comment
                </button>

                <button className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-600 rounded-lg font-semibold hover:bg-green-200 transition-colors">
                  📤 Share
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-12 bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-center">
          <p className="text-gray-700 mb-2">
            💝 <strong>Your story matters.</strong> Sharing helps others realize they're not alone.
          </p>
          <p className="text-sm text-gray-600">
            All posts are moderated to ensure a safe and supportive community. Personal details can be kept anonymous.
          </p>
        </div>
      </div>
    </div>
  )
}
