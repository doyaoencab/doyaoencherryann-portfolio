export const Projects = () => {

return (
<section id="projects" className="min-h-screen flex items-center justify-center">
  <div className="flex flex-col items-center text-center h-full">
    {/* h1 + h2 block */}
    <div className="max-w-5xl px-4 border-white/10 border hover:-translate-y-1 transition-all">
      <h1 className="text-7xl font-bold">Error 404</h1>
      <h2 className="text-4xl py-5">Not Found</h2>
    </div>

    {/* paragraph block */}
    <div className="p-8 font-sans text-lg mb-6 max-w-5xl">
      <p className="text-xl py-6">
        I’m still new to web development and haven’t built coding projects yet, since I only recently started exploring this field. Most of my academic work so far has centered on networking and Packet Tracer activities, which are a big part of my major. As I continue learning, I’m excited to apply my skills to real coding projects and grow my portfolio!
      </p>
    </div>
  </div>
</section>
)
}