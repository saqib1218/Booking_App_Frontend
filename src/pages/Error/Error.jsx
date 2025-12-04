import cover from '../../assets/error/cover11.png';
import errorImg from '../../assets/error/error.png';
import { Link } from 'react-router-dom';

export default function ErrorPage() {
  return (
    <main className="bg-white min-h-screen">
      <section className="relative w-full">
        <div className="relative h-64 md:h-80 lg:h-96">
          <img src={cover} alt="Error cover" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 h-full flex flex-col items-start justify-center text-white px-4 md:px-8 text-left max-w-6xl mx-auto w-full">
            <h1 className="text-4xl md:text-5xl font-semibold">404 Error</h1>
            <p className="mt-2 text-sm md:text-base text-accent">Home <span className="mx-1">&gt;</span> Error</p>
          </div>
        </div>
      </section>

      <section className="w-full bg-accent">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12 text-center">
          <img src={errorImg} alt="Error" className="mx-auto w-72 h-72 md:w-96 md:h-96 object-contain" />
          <h2 className="mt-1 text-3xl md:text-4xl font-bold text-black">Ohh! Page Not Found</h2>
          <p className="mt-0 text-sm text-gray-600 max-w-2xl mx-auto">
            The page you were looking for doesn’t exist or may have been moved. Please check the URL
            or go back to the homepage.
          </p>
          <div className="mt-6">
            <Link to="/" className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-md font-semibold hover:opacity-90">
              Back to Home
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-4 h-4"><path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8"/></svg>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
