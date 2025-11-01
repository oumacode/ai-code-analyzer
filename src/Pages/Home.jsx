function Home() {
  return (
    <div className="bg-gray-900 min-h-screen flex items-center justify-center overflow-x-hidden overflow-y-auto">
      <div className="relative isolate w-full px-6 py-20 sm:py-32 lg:px-8">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
        >
          <div
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
            className="relative left-1/2 aspect-[1155/678] w-[40rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-25 sm:w-[80rem]"
          />
        </div>

        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Your AI repo reviewer
          </h1>
          <p className="mt-8 text-lg text-gray-400 sm:text-xl">
            Automate code reviews with intelligent AI that not only spots issues
            but generates improved code ready to commit.
          </p>
          <div className="mt-10 flex items-center justify-center">
            <a
              href="#"
              className="rounded-md bg-[#fafafa] px-6 py-3 text-sm font-semibold text-black hover:scale-105  focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 rounded-full"
            >
              Start Reviewing
            </a>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 transform-gpu overflow-hidden blur-3xl"
        >
          <div
            style={{
              clipPath:
                "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
            }}
            className="relative left-1/2 aspect-[1155/678] w-[40rem] -translate-x-1/2 bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-25 sm:w-[80rem]"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
