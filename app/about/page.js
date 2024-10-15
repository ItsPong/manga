"use client";

import Header from "../element/header/page";
import Footer from "../element/footer/page";
import styles from "./about.module.css";
import {
  BsWhatsapp,
  BsEnvelopeAtFill,
  BsFillTelephoneOutboundFill,
} from "react-icons/bs"; // Icons

export default function AboutUs() {
  const teamMembers = [
    {
      name: "Muhammad Shafa Narariya",
      id: "5025231016",
      image: "/assets/profile_images/Shafa.png",
    },
    {
      name: "Andi Nur Nabila Syalwani",
      id: "5025231104",
      image: "/assets/profile_images/Ilaa.png",
    },
    {
      name: "Muhammad Ammar Ghifari",
      id: "5025231109",
      image: "/assets/profile_images/Ammar.png",
    },
  ];

  return (
    <div className={styles.aboutUs}>
      <Header />
      <main>
        <section className={styles.intro}>
          <h1 className={styles.title}>Meet Our Beautiful Team</h1>
          <p className={styles.description}>
            Kami adalah sekelompok individu yang bersemangat dan berkomitmen
            pada keunggulan dan inovasi.
            <br />
            Bersama-sama, kami berusaha untuk membuat perbedaan dalam segala hal
            yang kami lakukan.
          </p>
          <a href="#contact" className={styles.contactButton}>
            Get In Touch
          </a>
        </section>

        <section className={styles.teamSection}>
          <div className={styles.teamContainer}>
            {teamMembers.map((member) => (
              <div className={styles.teamMember} key={member.id}>
                <div className={styles.memberPhoto}>
                  <img src={member.image} alt={`Foto ${member.name}`} />
                  <div className={styles.memberInfo}>
                    <p>{member.name}</p>
                    <p>{member.id}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className={styles.contactSection}>
          <div className={styles.contactContainer}>
            <div className={styles.contactInfo}>
              <h2 className={styles.contactTitle}>Call Us</h2>
              <p className={styles.contactDescription}>
                Hubungi tim kami Senin-Jumat dari jam 8 pagi sampai 5 sore.
              </p>
              <div className={styles.contactDetails}>
                <BsFillTelephoneOutboundFill />
                <span className={styles.phoneNumber}>+62 812-1234-567</span>
              </div>

              <h2 className={styles.contactTitle}>Chat With Us</h2>
              <p className={styles.contactDescription}>
                Mulai obrolan dengan tim kami yang ramah melalui live chat.
              </p>
              <div className={styles.chatLinks}>
                <div className={styles.chatLink}>
                  <BsEnvelopeAtFill />
                  <span>Kirim melalui email</span>
                </div>
                <div className={styles.chatLink}>
                  <BsWhatsapp />
                  <span>Kirim melalui WhatsApp</span>
                </div>
              </div>
            </div>

            <form
              className={styles.contactForm}
              method="post"
              id="contactForm"
              name="contactForm">
              <h2 className={styles.contactFormTitle}>Contact Us</h2>
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.formLabel}>
                  Name
                </label>
                <input
                  type="text"
                  className={styles.formControl}
                  name="name"
                  id="name"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.formLabel}>
                  Email
                </label>
                <input
                  type="email"
                  className={styles.formControl}
                  name="email"
                  id="email"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="message" className={styles.formLabel}>
                  Message
                </label>
                <textarea
                  className={styles.formControl}
                  name="message"
                  id="message"
                  cols="30"
                  rows="7"
                  required></textarea>
              </div>
              <div className={styles.formGroup}>
                <input
                  type="submit"
                  value="Send Message"
                  className={styles.submitButton}
                />
                <span className={styles.submitting}></span>
              </div>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
