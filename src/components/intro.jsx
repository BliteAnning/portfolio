import student from "../assets/crop.jpg";
import galaxy from "../assets/galaxy.mp4";

const Intro = () => {
  return (
    <section id="intro" className="custom-background min-h-screen text-foreground py-16 relative">
      <div className="container mx-auto px-4">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src={galaxy} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="z-10 relative sm:flex text-center mt-20">
          <div>
            <h1 className="text-5xl text-white md:text-6xl font-bold mb-4">
              I am <span className="text-6xl text-purple-600">Bright Anning</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              I am a full-stack developer with a passion for creating innovative and user-friendly web and mobile applications.
              I have a fair knowledge in building embedded systems and developing databases.
              Explore more about me and my work below.

            </p>
          </div>

          <div className="mx-auto bg-gradient-to-b from-teal-500 rounded-full w-80 h-80 relative overflow-hidden  md:h-96 md:w-96">
            <img src={student} className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
export default Intro;