import Hero from "../Components/Hero";
import Products from "../Components/Products";
import About from "../Components/About";
import ContactForm from "../Components/ContactForm";
import Testimonials from "../Components/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Products />
      <Testimonials />
      <About />
      <ContactForm />
    </>
  );
}