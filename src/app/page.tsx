export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <main className="container mx-auto px-4 py-12">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Altimeter
          </h1>
          <p className="text-xl text-foreground/70">
            Built with Next.js and Tailwind CSS Color Variables
          </p>
        </header>

        {/* Color Palette Showcase */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-8 text-center">Custom Color Palette</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Primary */}
            <div className="bg-primary text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-2">Primary</h3>
              <p className="text-white/90">bg-primary</p>
              <p className="text-sm text-white/80 mt-2">Blue palette from Tailwind</p>
            </div>

            {/* Secondary */}
            <div className="bg-secondary text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-2">Secondary</h3>
              <p className="text-white/90">bg-secondary</p>
              <p className="text-sm text-white/80 mt-2">Violet palette from Tailwind</p>
            </div>

            {/* Accent */}
            <div className="bg-accent text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-2">Accent</h3>
              <p className="text-white/90">bg-accent</p>
              <p className="text-sm text-white/80 mt-2">Pink palette from Tailwind</p>
            </div>

            {/* Success */}
            <div className="bg-success text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-2">Success</h3>
              <p className="text-white/90">bg-success</p>
              <p className="text-sm text-white/80 mt-2">Emerald palette from Tailwind</p>
            </div>

            {/* Warning */}
            <div className="bg-warning text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-2">Warning</h3>
              <p className="text-white/90">bg-warning</p>
              <p className="text-sm text-white/80 mt-2">Amber palette from Tailwind</p>
            </div>

            {/* Danger */}
            <div className="bg-danger text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-2">Danger</h3>
              <p className="text-white/90">bg-danger</p>
              <p className="text-sm text-white/80 mt-2">Red palette from Tailwind</p>
            </div>

            {/* Info */}
            <div className="bg-info text-white rounded-lg shadow-lg p-6 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-2">Info</h3>
              <p className="text-white/90">bg-info</p>
              <p className="text-sm text-white/80 mt-2">Cyan palette from Tailwind</p>
            </div>

            {/* Foreground */}
            <div className="bg-foreground text-background rounded-lg shadow-lg p-6 transform hover:scale-105 transition-transform">
              <h3 className="text-2xl font-bold mb-2">Foreground</h3>
              <p className="text-background/90">bg-foreground</p>
              <p className="text-sm text-background/80 mt-2">Dynamic text color</p>
            </div>
          </div>
        </section>

        {/* Interactive Buttons */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-8 text-center">Interactive Components</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-white rounded-lg hover:opacity-90 transition-opacity shadow-md">
              Primary Button
            </button>
            <button className="px-6 py-3 bg-secondary text-white rounded-lg hover:opacity-90 transition-opacity shadow-md">
              Secondary Button
            </button>
            <button className="px-6 py-3 bg-accent text-white rounded-lg hover:opacity-90 transition-opacity shadow-md">
              Accent Button
            </button>
            <button className="px-6 py-3 bg-success text-white rounded-lg hover:opacity-90 transition-opacity shadow-md">
              Success Button
            </button>
            <button className="px-6 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors shadow-md">
              Outline Button
            </button>
          </div>
        </section>

        {/* Cards Demo */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-8 text-center">Card Components</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-primary/20 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-4 text-2xl">
                🚀
              </div>
              <h3 className="text-xl font-semibold mb-2 text-primary">Fast Performance</h3>
              <p className="text-foreground/70">Built with Next.js for optimal speed and SEO.</p>
            </div>
            <div className="border border-secondary/20 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-lg flex items-center justify-center mb-4 text-2xl">
                🎨
              </div>
              <h3 className="text-xl font-semibold mb-2 text-secondary">Beautiful Design</h3>
              <p className="text-foreground/70">Styled with Tailwind CSS custom color variables.</p>
            </div>
            <div className="border border-accent/20 rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-accent/10 text-accent rounded-lg flex items-center justify-center mb-4 text-2xl">
                ⚡
              </div>
              <h3 className="text-xl font-semibold mb-2 text-accent">Easy to Customize</h3>
              <p className="text-foreground/70">Modify color variables in globals.css easily.</p>
            </div>
          </div>
        </section>

        {/* Alert Demo */}
        <section className="mb-16">
          <h2 className="text-3xl font-semibold mb-8 text-center">Alert Messages</h2>
          <div className="space-y-4 max-w-2xl mx-auto">
            <div className="bg-success/10 border border-success text-success rounded-lg p-4">
              <strong>Success!</strong> Your changes have been saved successfully.
            </div>
            <div className="bg-warning/10 border border-warning text-warning rounded-lg p-4">
              <strong>Warning!</strong> Please review your input before proceeding.
            </div>
            <div className="bg-danger/10 border border-danger text-danger rounded-lg p-4">
              <strong>Error!</strong> Something went wrong. Please try again.
            </div>
            <div className="bg-info/10 border border-info text-info rounded-lg p-4">
              <strong>Info:</strong> This is an informational message for you.
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center pt-8 border-t border-foreground/10">
          <p className="text-foreground/70">
            Powered by{" "}
            <span className="text-primary font-semibold">Next.js</span>
            {" "}and{" "}
            <span className="text-secondary font-semibold">Tailwind CSS</span>
          </p>
        </footer>
      </main>
    </div>
  );
}
