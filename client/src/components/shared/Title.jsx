import { Helmet } from "react-helmet-async";

const Title = ({
  title = "ChatApp",
  description = "This is a chat app called as Chatify",
}) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
};

export default Title;
 