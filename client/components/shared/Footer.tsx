import React from "react";

type FooterProps = {};

const Footer: React.FC<FooterProps> = () => {
  return (
    <footer className="py-8 dark:bg-[#181a1d] bg-[#fff] border-t dark:border-accent border-[#e2e8f0]">
      <div className="xl:container mx-auto px-[5%] text-center">
        <p className="dark:text-[#adb5bd] text-[#666] text-sm">
          &copy; 2026 Hasan Rifat. Designed &amp; Built by me.
        </p>
      </div>
    </footer>
  );
};
export default Footer;
