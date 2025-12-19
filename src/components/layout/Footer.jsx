import { Button } from '../ui/Button';
import { FaWhatsapp, FaInstagram, FaFacebook, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

export const Footer = () => {
    const whatsappLink = "https://wa.me/5512992057388";

    return (
        <footer id="contato" className="bg-gray-900 text-white pt-20 pb-10">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="col-span-1 lg:col-span-1">
                        <h2 className="font-display font-bold text-3xl mb-4">
                            MK <span className="text-brand-gold">Planejados</span>
                        </h2>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            Transformando sonhos em realidade com móveis sob medida de alto padrão.
                            Atendendo todo o Vale do Paraíba com excelência.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://www.facebook.com/MkPlanejando" target="_blank" rel="noopener noreferrer" className="bg-gray-800 p-3 rounded-full hover:bg-brand-gold hover:text-white transition-colors">
                                <FaFacebook size={20} />
                            </a>
                            <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-brand-gold hover:text-white transition-colors">
                                <FaInstagram size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Contact Column */}
                    <div className="col-span-1 lg:col-span-2">
                        <h3 className="font-display text-xl font-bold mb-6">Fale Conosco</h3>
                        <div className="flex flex-col gap-4">
                            <div className="flex items-start gap-4">
                                <div className="bg-brand-gold/20 p-3 rounded-lg text-brand-gold mt-1">
                                    <FaMapMarkerAlt />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">Região de Atuação</h4>
                                    <p className="text-gray-400">Todo o Vale do Paraíba<br />(De Queluz até Arujá)</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-brand-gold/20 p-3 rounded-lg text-brand-gold mt-1">
                                    <FaPhone />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">Contato</h4>
                                    <a href={whatsappLink} className="text-gray-400 hover:text-brand-gold transition-colors">
                                        +55 12 99205-7388
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CTA Column */}
                    <div className="col-span-1">
                        <h3 className="font-display text-xl font-bold mb-6">Vamos Começar?</h3>
                        <p className="text-gray-400 mb-6">
                            Solicite seu orçamento agora mesmo e ganhe o projeto 3D gratuito no fechamento.
                        </p>
                        <Button
                            variant="whatsapp"
                            className="w-full justify-center"
                            onClick={() => window.open(whatsappLink, '_blank')}
                        >
                            <FaWhatsapp className="mr-2 text-xl" />
                            Chamar no WhatsApp
                        </Button>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} MK Planejados. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};
