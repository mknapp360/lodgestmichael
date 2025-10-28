import Footer from './components/Footer';
import './App.css'

function App() {
   return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Group Photo */}
      <div className="relative">
        <img 
          src="/hero-image.jpg" 
          alt="Lodge Members" 
          className="w-full h-64 md:h-96 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      </div>

      {/* Schedule & Events Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-gray-800">
          Our Schedule & Events
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Next Regular Meeting */}
          <div className="bg-white border-2 border-gray-200 p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold mb-4 text-gray-800 text-center">
              Next Regular Meeting
            </h3>
            <div className="text-gray-700 text-left">
              <p className="font-bold">Ceremony of Initation</p>
              <p>Nov 5th @ 5.30pm</p>
              <p className="pt-8">Visitors welcome</p>
              <p>Contact the Secretary at:</p>
              <p className="text-blue-600 break-all font-bold">secretary4426@lodgestmichael.co.uk</p>
              <p className="pt-8">Followed by a festive board</p>
              <p className="font-semibold">Dining fee: £24</p>
              <p>Contact the Dining Steward at:</p>
              <p className="text-blue-600 break-all font-bold">dining4426@lodgestmichael.co.uk</p>
            </div>
          </div>

          {/* Our Events & Presentations */}
          <div className="bg-white border-2 border-gray-200 p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold mb-4 text-gray-800 text-center">
              Our Events & Presentations
            </h3>
            <div className="space-y-3 text-gray-700">
              <p className="font-semibold">Lodge of Instruction</p>
              <p>Meets Tuesdays throughout this year as agreed by our members at 7.30pm.</p>
            </div>
          </div>

          {/* Upcoming Events at other local Lodges */}
          <div className="bg-white border-2 border-gray-200 p-6 rounded-lg shadow-sm">
            <h3 className="text-xl font-bold mb-4 text-gray-800 text-center">
              Upcoming Events at other local Lodges
            </h3>
            <div className="space-y-3 text-gray-700">
              <p className="font-semibold"></p>
              <p></p>
              <p></p>
            </div>
          </div>
        </div>

        {/* What is Freemasonry Section */}
        <div className="relative mb-12">
          <img 
            src="/lodge-interior.jpg" 
            alt="Lodge Interior" 
            className="w-full h-64 md:h-96 object-cover rounded-lg"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 rounded-lg flex items-center justify-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              What is Freemasonry?
            </h2>
          </div>
        </div>

        {/* Description Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              One of the oldest social and charitable organisations in the world, 
              Freemasonry's roots go to the traditions of the medieval stonemasons 
              who built our cathedrals and castles.
            </p>
            <p>
              It is now more a matter of the famous phrase:
            </p>
            <p>
              Freemasonry that instrument is the medieval stonemasons, stonemasons 
              today are no longer the operative builders of cathedrals. To demonstrate 
              their level of qualification, they would use grips, words and signs in 
              order to distinguish themselves from unqualified builders.
            </p>
            <p>
              Freemasonry uses building analogies to teach members how to lead 
              productive lives that benefit the communities that they live in. In the 
              medieval era, stonemasons wore aprons and gloves to protect themselves 
              while working on shaping rough pieces of stone, but in today's society 
              Freemasons meet to build friendships and communities rather than cathedrals 
              and castles.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <img 
              src="/certificate.png" 
              alt="Masonic Certificate" 
              className="w-full max-w-md rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    <Footer />
    </div>
    
  );
}

export default App;
