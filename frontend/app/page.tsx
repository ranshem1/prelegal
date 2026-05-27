import NDAForm from '@/components/NDAForm'

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Mutual NDA Creator</h1>
          <p className="mt-2 text-gray-600">
            Fill in the details below to generate your Mutual Non-Disclosure Agreement.
          </p>
        </header>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <NDAForm />
        </div>
      </div>
    </main>
  )
}
