import React from "react";
import { motion } from "framer-motion";

const FadeInSection = ({ children, delay = 0, direction = 'up' }) => {
    // Konfigurasi animasi 
    const variants = {
        // state awal (sebelum masuk viewport)
        hidden: {
            opacity: 0,
            y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
            x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
        },

        visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: {
                duration: 0.6,
                delay: delay,
                ease: 'easeOut',
            },
        },
    };

    return (
        <motion.div
          initial= "hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3}}
          variants={variants}
          >
            {children}
          </motion.div>
    );
};

export default FadeInSection;