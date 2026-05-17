"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="large"
        background="grid"
        cardStyle="outline"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Tổng quan",
          id: "#hero",
        },
        {
          name: "Giới thiệu",
          id: "#about",
        },
        {
          name: "Tiện nghi",
          id: "#features",
        },
        {
          name: "Đánh giá",
          id: "#testimonials",
        },
        {
          name: "Liên hệ",
          id: "#contact",
        },
      ]}
      brandName="Kennal Beach"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogo
      logoText="Kennal Beach Resort"
      description="Giữa lòng THIÊN NHIÊN, nơi bãi biển cạn an toàn tuyệt đối và view biển 100% đón chờ kỳ nghỉ của bạn tại Phú Yên."
      buttons={[
        {
          text: "Đặt phòng ngay",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beach-seen-from-wooden-construction-with-roof_181624-19102.jpg"
      imageAlt="luxury beach resort exterior"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Trải nghiệm nghỉ dưỡng tuyệt vời"
      description="Chúng tôi cung cấp không gian nghỉ dưỡng với view biển 100%, phòng ốc sạch đẹp và chất lượng hải sản được tuyển chọn kỹ lưỡng. An toàn, yên bình giữa lòng thiên nhiên."
      bulletPoints={[
        {
          title: "View Biển 100%",
          description: "Mỗi phòng đều có tầm nhìn thẳng ra bãi biển tuyệt đẹp.",
        },
        {
          title: "Bãi biển an toàn",
          description: "Bãi biển cạn, cực kỳ an toàn cho cả gia đình và trẻ nhỏ.",
        },
        {
          title: "Hải sản tươi ngon",
          description: "Thực đơn hải sản được chủ tuyển chọn kỹ mỗi ngày.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/panoramic-sauna-view-organic-wooden-columns-resort-style-wellness_169016-68883.jpg"
      mediaAnimation="slide-up"
      imageAlt="clean hotel room with sea view"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "Không ồn ào",
          "Không khói bụi",
          "Không lo âu",
        ],
      }}
      positiveCard={{
        items: [
          "Wi-Fi miễn phí",
          "Bể bơi ngoài trời",
          "Đỗ xe miễn phí",
          "Bữa sáng miễn phí",
        ],
      }}
      title="Tiện ích đẳng cấp"
      description="Tận hưởng mọi dịch vụ nghỉ dưỡng cao cấp tại Kennal Beach."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Nguyễn Văn A",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-enjoying-her-summer-holidays_1140-52.jpg",
          imageAlt: "portrait of happy customer",
        },
        {
          id: "2",
          name: "Trần Thị B",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-fat-tourist-traveling_23-2151742642.jpg",
          imageAlt: "portrait of satisfied traveler",
        },
        {
          id: "3",
          name: "Lê Văn C",
          imageSrc: "http://img.b2bpic.net/free-photo/extreme-sports-healthy-lifestyle-concept-close-up-view-happy-smiling-young-bearded-surfer-carrying-surfboard-his-head-his-way-ocean_273609-1543.jpg",
          imageAlt: "smiling vacationer portrait",
        },
        {
          id: "4",
          name: "Phạm Văn D",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-having-video-call-her-tablet-while-being-vacation_23-2149092787.jpg",
          imageAlt: "smiling happy guest portrait",
        },
        {
          id: "5",
          name: "Đỗ Thị E",
          imageSrc: "http://img.b2bpic.net/free-photo/youth-modern-sport-activities-active-recreation-attractive-bearded-guy-posing-with-his-board-against-landscape-wild-beach-calm-waves-blue-sea-water-looking-happy_273609-1550.jpg",
          imageAlt: "portrait of smiling tourist",
        },
      ]}
      cardTitle="Đánh giá từ khách hàng"
      cardTag="4.8/5"
      cardAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Booking.com",
        "Agoda",
        "Trip.com",
        "Traveloka",
        "Skyscanner",
        "Google Maps",
        "VnExpress",
      ]}
      title="Được đối tác tin tưởng"
      description="Đặt phòng của chúng tôi qua các nền tảng du lịch uy tín hàng đầu."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Giờ nhận và trả phòng?",
          content: "Giờ nhận phòng là 14:00 và trả phòng là 12:00 hàng ngày.",
        },
        {
          id: "2",
          title: "Có bao gồm bữa sáng không?",
          content: "Có, chúng tôi phục vụ bữa sáng miễn phí cho mọi khách lưu trú.",
        },
        {
          id: "3",
          title: "Có chỗ đỗ xe không?",
          content: "Khu nghỉ dưỡng có bãi đỗ xe miễn phí và rộng rãi cho khách.",
        },
      ]}
      title="Câu hỏi thường gặp"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Liên hệ đặt phòng"
      title="Sẵn sàng cho kỳ nghỉ của bạn?"
      description="Liên hệ ngay để nhận ưu đãi tốt nhất qua hotline: +84 769 222 229."
      buttons={[
        {
          text: "Gọi ngay",
          href: "tel:+84769222229",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-vector/labels-collection-hotel-business_23-2150253094.jpg"
      logoText="Kennal Beach"
      columns={[
        {
          title: "Thông tin",
          items: [
            {
              label: "Về chúng tôi",
              href: "#about",
            },
            {
              label: "Tiện nghi",
              href: "#features",
            },
          ],
        },
        {
          title: "Liên hệ",
          items: [
            {
              label: "Hotline",
              href: "tel:+84769222229",
            },
            {
              label: "Địa chỉ",
              href: "#contact",
            },
          ],
        },
      ]}
      imageAlt="minimal resort logo design"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
