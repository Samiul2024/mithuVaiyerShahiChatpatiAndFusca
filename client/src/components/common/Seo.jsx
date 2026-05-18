
import { Helmet } from "react-helmet-async";

import businessInfo from "../../constants/businessInfo";

const Seo = ({
  title,
  description,
}) => {
  return (
    <Helmet>

      <title>
        {title}
      </title>

      <meta
        name="description"
        content={description}
      />

      <meta
        name="keywords"
        content={businessInfo.keywords.join(", ")}
      />

      <meta
        property="og:title"
        content={title}
      />

      <meta
        property="og:description"
        content={description}
      />

      <meta
        property="og:type"
        content="website"
      />

      <meta
        property="og:locale"
        content="en_BD"
      />

    </Helmet>
  );
};

export default Seo;

