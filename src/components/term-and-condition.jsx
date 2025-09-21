import FadeIn from "./fade-in";

const TermAndCondition = () => {
  return (
    <>
      <FadeIn delay={0.5}>
        <p className="text-[14px] text-text-small md:text-white mt-20 md:mt-10 mb-2 text-left font-normal">
          By signin up, I accept the OneSyncID{" "}
          <a
            href="#"
            className="underline text-light-primary md:text-secondary"
          >
            Cloud terms of service
          </a>{" "}
          and acknowledge the{" "}
          <a
            href="#"
            className="underline text-light-primary md:text-secondary"
          >
            privacy policy
          </a>
          .
        </p>
      </FadeIn>
    </>
  );
};

export default TermAndCondition;
