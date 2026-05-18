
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
              src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1459744052245595%2F&show_text=false&width=267&t=0"
              title="Food Reel"
              allowFullScreen
            />


            {/* <iframe src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1459744052245595%2F&show_text=false&width=267&t=0" width="267" height="476" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowFullScreen="true"></iframe> */}

          </div>

          <div className="w-[320px] h-[570px] rounded-[30px] overflow-hidden shadow-2xl bg-gray-900">

            <iframe
              className="w-full h-full"
              src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F1459744052245595%2F&show_text=false&width=267&t=0"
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

