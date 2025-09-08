import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { SplitText } from "gsap/all"


const MassageSection = () => {
  useGSAP(() => {
    const firstMsgSplite = SplitText.create(".first-massage", { type: "words" })
    const secMsgSplite = SplitText.create(".second-message", { type: "words" })
    const paragraphSplite = SplitText.create(".message-content p", { type: "words, lines",linesClass:".paragraph-line" })

    gsap.to(firstMsgSplite.words,{
      color:"#faeade",
      ease:"power1.in",
      stagger:1,
      scrollTrigger:{
        trigger:".message-content",
        start:"top center",
        end:"30% center",
        scrub:true,
        
      }
    })
    gsap.to(secMsgSplite.words,{
      color:"#faeade",
      ease:"power1.in",
      stagger:1,
      scrollTrigger:{
        trigger:".second-message",
        start:"top center",
        end:"bottom center",
        scrub:true,
        
      }
    })

    const revealTl = gsap.timeline({
      scrollTrigger: {
        trigger: ".msg-text-scroll",
        start: "top center",
        toggleActions: "play none none none"
      }
    });

    revealTl.to(".msg-text-scroll", {
      duration: 1,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      ease: "circ.inOut"
    });

    const pragraphTl = gsap.timeline({
      scrollTrigger:{
        trigger:".message-content p",
        start:"top center",
      }
    })
    pragraphTl.from(paragraphSplite.words,{
      yPercent:300,
      rotate:3,
      ease:"power1.inOut",
      duration:.3,
      stagger:0.01,
    })
  })
  return (
    <div className='message-content'>
      <div className="container flex-cernter mx-auto">
        <div className="h-full w-full">
          <div className="msg-wrapper">
            <h1 className='first-massage'>
              Stir up your
              fearless past and
            </h1>
            <div
            style={{
              clipPath:"polygon(0 0, 0 0, 0 100%, 0% 100%);"
            }}
            className='msg-text-scroll'>
              <div className='bg-light-brown md:pb-5 pb-3 px-5'>
                <h2 className='text-red-brown'>FUEL UP</h2>
              </div>
            </div>
            <h1 className='second-message'>
              your future with every
              gulp of Perfect Protein
            </h1>
          </div>
          <div className='flex-center md:mt-20 mt-10'>
            <div className='max-w-md overflow-hidden px-10 flex-center'>
              <p className="">
                Rev up your rebel spirit and feed the adventure of life with SPYLT, where you're one chug away from epic nostalgia and fearless fun.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MassageSection