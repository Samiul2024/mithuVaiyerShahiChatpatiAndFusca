
import Container from "../../components/common/Container";

const VideoSection = () => {
  return (
    <section className="py-24 bg-black text-white">

      <Container>

        <div className="text-center mb-14">

          <h2 className="text-4xl font-bold">
            Customer Reactions
          </h2>

          <p className="mt-4 text-gray-400">
            Watch our food experience
          </p>

        </div>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Food Video"
              allowFullScreen
            />
          </div>

          <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Food Video"
              allowFullScreen
            />
          </div>

        </div>

      </Container>
    </section>
  );
};

export default VideoSection;

