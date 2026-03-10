import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex items-center justify-center p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-12 border-4 border-pastel-pink">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
            Zeenath
          </h1>
          <p className="text-2xl text-gray-600 mb-8">
            Student at Open University of Sri Lanka
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-pink-200 to-pink-300 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold text-pink-800 mb-4">Frontend</h2>
            <ul className="text-gray-700 space-y-2">
              <li>• React</li>
              <li>• Next.js</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-200 to-blue-300 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold text-blue-800 mb-4">Backend</h2>
            <ul className="text-gray-700 space-y-2">
              <li>• Node.js</li>
              <li>• Python</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-green-200 to-green-300 p-6 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-semibold text-green-800 mb-4">Cloud & Databases</h2>
            <ul className="text-gray-700 space-y-2">
              <li>• MongoDB</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-yellow-200 to-orange-200 p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold text-orange-800 mb-4">Tools</h2>
          <ul className="text-gray-700 space-y-2">
            <li>• Git</li>
            <li>• Postman</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
