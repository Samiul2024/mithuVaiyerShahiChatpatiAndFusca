
import Container from "../../components/common/Container";
import SectionTitle from "../../components/common/SectionTitle";

const VideoSection = () => {
  return (
    <section className="py-24 bg-black text-white">

      <Container>

        <SectionTitle
          title="Food Reels"
          subtitle="Watch our customer experiences and food preparation"
        />

        <div className="flex flex-wrap justify-center gap-8">

          <div className="w-[320px] h-[570px] rounded-[30px] overflow-hidden shadow-2xl bg-gray-900">

            <iframe
              className="w-full h-full"
              src="https://www.facebook.com/plugins/video.php"
              title="Food Reel"
              allowFullScreen
            />

          </div>

          <div className="w-[320px] h-[570px] rounded-[30px] overflow-hidden shadow-2xl bg-gray-900">

            <iframe
              className="w-full h-full"
              src="https://www.facebook.com/plugins/video.php"
              title="Food Reel"
              allowFullScreen
            />

          </div>

        </div>

      </Container>
    </section>
  );
};

export default VideoSection;

