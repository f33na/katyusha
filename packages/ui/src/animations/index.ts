export const textInViewAnimation = {
    transition: { duration: 0.6, delay: 0.3 },
    initial: { opacity: 0, y: 10 },
    whileInView: { opacity: 1, y: 0 },
};

export const textInViewAnimationWithDelay = (index: number) => ({
    transition: { duration: 0.6, delay: 0.3 + 0.3 * index },
    initial: { opacity: 0, y: 10 },
    whileInView: { opacity: 1, y: 0 },
});

export const textOnceStaticAnimation = {
    transition: { duration: 0.6 },
    initial: { opacity: 0 },
    animate: { opacity: 1 },
};

/** @deprecated use textOnceStaticAnimation */
export const textOnceStaticAnimtaion = textOnceStaticAnimation;

export const sectionInViewAnimation = {
    transition: { duration: 0.6 },
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
};
