// app/page.tsx
import { Layers, ArrowRight, Check, BookOpen, LineChart, Users, Globe, BarChart3, CreditCard, BrainCircuit } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Layers className="h-8 w-8 text-primary-500" />
              <span className="ml-2 text-xl font-bold text-gray-900">Trainify</span>
            </div>
            <nav className="hidden md:flex space-x-10">
              <a href="#features" className="text-gray-500 hover:text-gray-900">Features</a>
              <a href="#plans" className="text-gray-500 hover:text-gray-900">Plans</a>
              <a href="#testimonials" className="text-gray-500 hover:text-gray-900">Testimonials</a>
              <a href="#faq" className="text-gray-500 hover:text-gray-900">FAQ</a>
            </nav>
            <div className="flex items-center space-x-4">
              <a 
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-primary-600 bg-primary-50 hover:bg-primary-100" 
                href="/login"
              >
                Log in
              </a>
              <a 
                className="hidden md:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700" 
                href="/register"
              >
                Sign up
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="max-w-7xl mx-auto pt-16 pb-24 px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6 xl:col-span-5">
              <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block">AI-Powered</span>
                <span className="block text-primary-600">Learning Platform</span>
              </h1>
              <p className="mt-6 text-xl text-gray-500">
                Personalized education at scale. Advanced analytics, adaptive learning, and AI-driven insights to help students achieve their full potential.
              </p>
              <div className="mt-10 flex space-x-4">
                <a 
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700" 
                  href="/register"
                >
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
                <a 
                  href="#features" 
                  className="inline-flex items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                >
                  Learn More
                </a>
              </div>
              <div className="mt-12">
                <p className="text-sm font-medium text-gray-500">Trusted by leading educational institutions</p>
                <div className="mt-4 flex space-x-8">
                  <div className="h-8 text-gray-400">Harvard University</div>
                  <div className="h-8 text-gray-400">Stanford</div>
                  <div className="h-8 text-gray-400">MIT</div>
                </div>
              </div>
            </div>
            <div className="mt-16 sm:mt-24 lg:mt-0 lg:col-span-6 xl:col-span-7">
              <div className="relative bg-gray-50 rounded-lg shadow-xl overflow-hidden">
                <Image
                  src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg"
                  alt="Student using Trainify platform"
                  width={1200}
                  height={800}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Intelligent Features for Modern Learning</h2>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
              Designed to enhance the educational experience for students, teachers, parents, and administrators.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature Cards */}
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-lg shadow p-6 transform transition-all hover:-translate-y-1 hover:shadow-lg">
                <div className={`h-12 w-12 rounded-md bg-${feature.color}-100 flex items-center justify-center mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other sections (How It Works, Pricing, Testimonials, FAQ) */}
      {/* ... يمكنك إضافة الأقسام الأخرى بنفس النمط ... */}

      {/* CTA Section */}
      <section className="bg-primary-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">Transform Your Learning Experience Today</h2>
          <p className="mt-4 text-xl text-primary-100 max-w-2xl mx-auto">
            Join thousands of students, teachers, and parents already using Trainify to achieve better educational outcomes.
          </p>
          <div className="mt-8 flex justify-center">
            <a 
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary-700 bg-white hover:bg-primary-50 shadow-sm" 
              href="/register"
            >
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a 
              href="#plans" 
              className="ml-4 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-800 hover:bg-primary-900"
            >
              View Plans
            </a>
          </div>
        </div>
      </section>
   <section>
    const HowItWorks = ()  {
  
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
          How Trainify Works
        </h2>
        <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
          Our platform brings together students, teachers, and parents in a unified learning ecosystem.
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary-100" />

        {[{
          number: 1,
          title: 'Personalized Registration',
          text: 'Students, teachers, and parents create role-specific accounts that provide customized experiences.',
          img: 'https://images.pexels.com/photos/5212696/pexels-photo-5212696.jpeg',
          imgFirst: false,
        }, {
          number: 2,
          title: 'AI Learning Assessment',
          text: 'Our AI analyzes learning patterns and knowledge levels to create tailored learning paths.',
          img: 'https://images.pexels.com/photos/8636603/pexels-photo-8636603.jpeg',
          imgFirst: true,
        }, {
          number: 3,
          title: 'Interactive Learning Experience',
          text: 'Engage with multimedia course materials, interactive assignments, and real-time feedback.',
          img: 'https://images.pexels.com/photos/5082579/pexels-photo-5082579.jpeg',
          imgFirst: false,
        }, {
          number: 4,
          title: 'Continuous Improvement',
          text: 'Receive ongoing personalized recommendations and analytics to improve learning outcomes.',
          img: 'https://images.pexels.com/photos/7516363/pexels-photo-7516363.jpeg',
          imgFirst: true,
        }].map(({ number, title, text, img, imgFirst }, idx) => (
          <div className="relative mb-16" key={idx}>
            <div className="flex items-center justify-center">
              <div className="z-10 flex items-center justify-center w-12 h-12 bg-primary-100 rounded-full border-4 border-white">
                <span className="text-primary-700 font-bold">{number}</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className={`${imgFirst ? 'md:order-last text-left md:pl-12' : 'text-right md:pr-12'}`}>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600">{text}</p>
              </div>
              <div className={`${imgFirst ? 'md:order-first md:pr-12' : 'md:pl-12'}`}>
                <Image
                  src={img}
                  alt={title}
                  width={600}
                  height={400}
                  className="rounded-lg shadow-md w-full h-auto"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  
};
   </section>
      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          {/* Footer content */}
          <div className="text-center">
            <p className="text-base text-gray-400">&copy; {new Date().getFullYear()} Trainify, Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// بيانات الميزات
const features = [
  {
    icon: <BrainCircuit className="h-6 w-6 text-primary-600" />,
    title: "AI-Driven Personalization",
    description: "Our adaptive learning system creates personalized pathways based on individual strengths, weaknesses, and learning pace.",
    color: "primary"
  },
  {
    icon: <BookOpen className="h-6 w-6 text-secondary-600" />,
    title: "Comprehensive Course Management",
    description: "Create, organize, and deliver engaging content with our intuitive course creation and management tools.",
    color: "secondary"
  },
  {
    icon: <LineChart className="h-6 w-6 text-accent-600" />,
    title: "Advanced Analytics",
    description: "Gain deep insights into student performance with detailed reports and predictive analytics.",
    color: "accent"
  },
  {
    icon: <Users className="h-6 w-6 text-success-600" />,
    title: "Collaborative Learning",
    description: "Foster collaboration with group projects, discussion forums, and peer-to-peer learning opportunities.",
    color: "success"
  },
  {
    icon: <Globe className="h-6 w-6 text-warning-600" />,
    title: "Multi-Language Support",
    description: "Break language barriers with our platform available in multiple languages, starting with English and Arabic.",
    color: "warning"
  },
  {
    icon: <BarChart3 className="h-6 w-6 text-error-600" />,
    title: "Performance Tracking",
    description: "Track progress with real-time performance monitoring and achievement milestones for students.",
    color: "error"
  }
];


