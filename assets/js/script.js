/* =====================================================
   NeuroFlow AI
   Main JavaScript
   Draze Studio
===================================================== */



document.addEventListener(
    "DOMContentLoaded",
    () => {



/* =====================================================
   Mobile Navbar
===================================================== */


const mobileBtn = document.querySelector(
    ".mobile-menu-btn"
);


const navMenu = document.querySelector(
    ".nav-menu"
);


if(mobileBtn && navMenu){


    mobileBtn.addEventListener(
        "click",
        () => {


            navMenu.classList.toggle("active");


                const icon =
                mobileBtn.querySelector("i");


                if(navMenu.classList.contains("active")){


                    icon.classList.remove(
                        "fa-bars"
                    );


                    icon.classList.add(
                        "fa-xmark"
                    );


                }
                else{


                    icon.classList.remove(
                        "fa-xmark"
                );


                    icon.classList.add(
                        "fa-bars"
                );


            }


        }
    );


}







/* =====================================================
   FAQ Accordion
===================================================== */


const faqItems = document.querySelectorAll(
    ".faq-item"
);



faqItems.forEach(
    (item)=>{


        const question =
        item.querySelector(
            ".faq-question"
        );


        const answer =
        item.querySelector(
            ".faq-answer"
        );


        const icon =
        question?.querySelector(
            "i"
        );



        if(question){


            question.addEventListener(
                "click",
                ()=>{


                    const isOpen =
                    item.classList.contains(
                        "active"
                    );



                    faqItems.forEach(
                        (other)=>{


                            other.classList.remove(
                                "active"
                            );


                            const otherAnswer =
                            other.querySelector(
                                ".faq-answer"
                            );


                            if(otherAnswer){

                                otherAnswer.style.maxHeight =
                                null;

                            }



                        }
                    );





                    if(!isOpen){


                        item.classList.add(
                            "active"
                        );



                        if(answer){

                            answer.style.maxHeight =
                            answer.scrollHeight +
                            "px";

                        }


                    }




                    if(icon){


                        icon.classList.toggle(
                            "fa-plus"
                        );


                        icon.classList.toggle(
                            "fa-minus"
                        );


                    }



                }
            );


        }



    }
);








/* =====================================================
   Scroll Reveal Animation
===================================================== */


const revealElements =
document.querySelectorAll(
    ".reveal"
);



const revealObserver =
new IntersectionObserver(
    (entries)=>{


        entries.forEach(
            (entry)=>{


                if(entry.isIntersecting){


                    entry.target.classList.add(
                        "active"
                    );


                    revealObserver.unobserve(
                        entry.target
                    );


                }


            }
        );


    },
    {

        threshold:0.15

    }
);



revealElements.forEach(
    (element)=>{

        revealObserver.observe(
            element
        );

    }
);








/* =====================================================
   Counter Animation
===================================================== */


const counters =
document.querySelectorAll(
    ".stat-item strong"
);



let counterStarted = false;



function startCounters(){


    if(counterStarted)
        return;



    counters.forEach(
        (counter)=>{


            const target =
            parseInt(
                counter.innerText
            );



            let current = 0;



            const increment =
            Math.ceil(
                target / 80
            );



            const update = ()=>{


                current += increment;



                if(current >= target){


                    counter.innerText =
                    target + "+";


                    return;


                }



                counter.innerText =
                current + "+";



                requestAnimationFrame(
                    update
                );


            };



            update();



        }
    );



    counterStarted = true;


}






const statsSection =
document.querySelector(
    ".statistics"
);



if(statsSection){


    const statsObserver =
    new IntersectionObserver(
        (entries)=>{


            if(entries[0].isIntersecting){


                startCounters();


            }


        },
        {
            threshold:0.5
        }
    );



    statsObserver.observe(
        statsSection
    );


}








/* =====================================================
   Header Scroll Effect
===================================================== */


const header =
document.querySelector(
    ".header"
);



if(header){


    window.addEventListener(
        "scroll",
        ()=>{


            if(window.scrollY > 50){


                header.classList.add(
                    "scrolled"
                );


            }
            else{


                header.classList.remove(
                    "scrolled"
                );


            }


        }
    );


}








/* =====================================================
   Smooth Scroll
===================================================== */


document
.querySelectorAll(
    'a[href^="#"]'
)
.forEach(
    (link)=>{


        link.addEventListener(
            "click",
            function(e){


                const target =
                document.querySelector(
                    this.getAttribute(
                        "href"
                    )
                );



                if(target){


                    e.preventDefault();


                    target.scrollIntoView({

                        behavior:"smooth"

                    });


                }


            }
        );


    }
);








/* =====================================================
   Dynamic Footer Year
===================================================== */


const year =
document.querySelector(
    ".footer-year"
);



if(year){


    year.textContent =
    new Date().getFullYear();


}




    }
);