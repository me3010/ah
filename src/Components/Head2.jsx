
import { useEffect, useState } from "react";

const Head2 = () => {
  const words = [
    "React JS Developer",
    "Web Developer",
    "FrontEnd Developer",
  ];

  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    let timeout;

    if (!isDeleting) {
      if (charIndex < currentWord.length) {
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        }, 120);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 1000);
      }
    } else {
      if (charIndex > 0) {
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        }, 80);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, wordIndex]);


  return (
 <div className="container-fluid  c  "  style={{ minHeight: "150vh" }}>
  <div className="row row-cols-2   m-auto py-3  x  ">
    <div className="col  py-3 text-light">
    <h3  className='  border border-1 border-light text-center py-3 px-2 g'>Welcome All In My Portifolio </h3>
<h1 className="w  mb-4"  style={{ minHeight: "120px" }} >
      Hi! I am Menna Allah Atef Shaaban
 ,{" "}
        <span >{text}</span>
        <span className="cursor">|</span>
      </h1>  
      <h6 className=" mb-5"> Hello everyone, I have 8 months of experience in web development.
</h6> 
<h4 className="ic mb-3">Let’s Connect <i class="far fa-arrow-alt-circle-right fs-3 "></i></h4>
       </div>
    <div className="col p-5    d-flex justify-content-center    "  style={{ maxHeight: "600px" }}>
    <img src="https://i.pinimg.com/736x/1f/00/78/1f00789a2856f593e81635602b7c640b.jpg" width={"90%"} height={"90%"}  className="gg" alt="" />
  </div>
  </div>

</div>  )
}

export default Head2