import { motion } from 'framer-motion';
import { FaClock, FaShieldAlt, FaLightbulb, FaBroom, FaUserTie, FaGem } from 'react-icons/fa';

const differentials = [
    {
        icon: <FaUserTie className="w-8 h-8 text-brand-gold" />,
        title: "Atendimento Personalizado",
        description: "Especialistas dedicados para criar um projeto sob medida para você, do início ao fim."
    },
    {
        icon: <FaClock className="w-8 h-8 text-brand-gold" />,
        title: "Entrega em 45 dias",
        description: "Prazos eficientes e rigorosamente cumpridos, sem abrir mão da qualidade e do acabamento premium."
    },
    {
        icon: <FaGem className="w-8 h-8 text-brand-gold" />,
        title: "Design Curvo & Sofisticado",
        description: "Formas elegantes e móveis curvos que trazem exclusividade e leveza para o seu ambiente."
    },
    {
        icon: <FaBroom className="w-8 h-8 text-brand-gold" />,
        title: "Entrega Limpa",
        description: "Seu ambiente entregue limpo e pronto para uso. Respeito total pelo seu lar."
    },
    {
        icon: <FaLightbulb className="w-8 h-8 text-brand-gold" />,
        title: "Iluminação Embutida",
        description: "Projetos que integram luz e marcenaria para criar atmosferas acolhedoras e funcionais."
    },
    {
        icon: <FaShieldAlt className="w-8 h-8 text-brand-gold" />,
        title: "Garantia de 3 Anos",
        description: "Tranquilidade total com nossa garantia estendida e assistência técnica ágil."
    }
];

export const Differentials = () => {
    return (
        <section id="diferenciais" className="py-20 bg-white">
            <div className="container mx-auto px-4 md:px-8">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-dark mb-4">
                            Onde o sonho da casa ideal <br />
                            <span className="text-brand-gold">ganha forma em móveis sob medida.</span>
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Atendimento personalizado, móveis sob medida com design curvo,
                            iluminação embutida e entrega em até 45 dias úteis.
                        </p>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {differentials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-shadow border border-gray-100 group"
                        >
                            <div className="mb-6 p-4 bg-white rounded-xl inline-block shadow-sm group-hover:scale-110 transition-transform duration-300">
                                {item.icon}
                            </div>
                            <h3 className="font-display text-xl font-bold text-brand-dark mb-3">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
