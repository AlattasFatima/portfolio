import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

const styles = {
    primary:
        "bg-(image:--gradient) bg-size-[200%_100%] bg-position-[0%_0%] text-on-accent hover:bg-position-[100%_0%]",
    secondary: "border border-line bg-surface text-ink hover:border-pink",
};

const magnet = { stiffness: 200, damping: 15 };

function Button({ href, variant = "primary", children }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, magnet);
    const springY = useSpring(y, magnet);
    const reduceMotion = useReducedMotion();
    const handleMove = (e) => {

        if (reduceMotion || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (box.left + box.width / 2)) * 0.15);
        y.set((e.clientY - (box.top + box.height / 2)) * 0.15);
    };

    const handleLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.a
            href={href}
            style={{ x: springX, y: springY }}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className={`rounded-full px-6 py-3 font-semibold transition-[background-position,border-color] duration-500 ${styles[variant]}`}
        >
            {children}
        </motion.a>
    );
}

export default Button;