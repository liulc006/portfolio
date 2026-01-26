import React, { useEffect, useRef} from "react";
import { useLocation } from "react-router-dom";

//Component to scroll to a specific part of the page when an element is clicked
const ScrollToAnchor = () => {
    const location = useLocation();
    const lastHash = useRef('');

    useEffect(()=>{
        if(location.hash){
            lastHash.current = location.hash.slice(1);
        };

        const id = lastHash.current;
        const el = id ? document.getElementById(id) : null;

        if(el){
            setTimeout(()=>{
                const headerOffset = 96;
                const elementPosition = el.getBoundingClientRect().top + (window.pageYOffset || document.documentElement.scrollTop);
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                     top: offsetPosition,
                     behavior: "smooth",
                });
                lastHash.current = '';
            }, 100);
        }

    }, [location]);

    return null;
};

export default ScrollToAnchor;