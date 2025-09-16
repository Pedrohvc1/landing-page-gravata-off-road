export default function ServicosPage() {
    return (
        <section className="section">
            <h1>Nossos Serviços e Rotas</h1>
            
            <div className="services-intro">
                <p>
                    Oferecemos diversas rotas para todos os níveis de aventura, desde passeios mais tranquilos 
                    até trilhas desafiadoras. Todas as experiências incluem agendamento prévio com reserva de 30% 
                    do valor da rota escolhida.
                </p>
            </div>

            <div className="routes-grid">
                <div className="route-card">
                    <h3>🌊 Rota Vertentes</h3>
                    <p><strong>Duração:</strong> 2 horas</p>
                    <p><strong>Destino:</strong> Barragem de Vertentes</p>
                    <p><strong>Nível:</strong> Iniciante</p>
                    <p>Rota perfeita para quem está começando, sem parada para banho.</p>
                    <div className="prices">
                        <span className="premium">Premium: R$ 349,00</span>
                        <span className="basic">Basic: R$ 279,00</span>
                    </div>
                </div>

                <div className="route-card winter">
                    <h3>🌙 Friozinho na Lua</h3>
                    <p><strong>Duração:</strong> 3 horas</p>
                    <p><strong>Destino:</strong> Mirante da Pedra da Lua</p>
                    <p><strong>Época:</strong> Sugestão de inverno</p>
                    <p>Experiência única com possibilidade de neblina e paisagens deslumbrantes.</p>
                    <div className="prices">
                        <span className="premium">Premium: R$ 439,00</span>
                        <span className="basic">Basic: R$ 329,00</span>
                    </div>
                </div>

                <div className="route-card summer">
                    <h3>🧺 Piquenique na Lua</h3>
                    <p><strong>Duração:</strong> 3 horas</p>
                    <p><strong>Destino:</strong> Mirante da Pedra da Lua</p>
                    <p><strong>Época:</strong> Sugestão de verão</p>
                    <p>Inclui piquenique no mirante com vista espetacular.</p>
                    <div className="prices">
                        <span className="premium">Premium: R$ 439,00</span>
                        <span className="basic">Basic: R$ 329,00</span>
                    </div>
                </div>

                <div className="route-card">
                    <h3>🥃 Rota da Cachaça</h3>
                    <p><strong>Destino:</strong> Cachaçaria Sanhaçu</p>
                    <p><strong>Observação:</strong> Não inclui acesso e consumação</p>
                    <p>Conheça a tradicional cachaçaria da região com degustação opcional.</p>
                    <div className="prices">
                        <span className="premium">Premium: R$ 519,00</span>
                        <span className="basic">Basic: R$ 399,00</span>
                    </div>
                </div>

                <div className="route-card">
                    <h3>🌴 Rota das Palmeiras</h3>
                    <p><strong>Duração:</strong> 4 horas</p>
                    <p><strong>Destino:</strong> Cachoeira da Palmeira</p>
                    <p><strong>Inclui:</strong> Parada para banho e visitação a campo de flores</p>
                    <p>Refrescante experiência com cachoeira e natureza exuberante.</p>
                    <div className="prices">
                        <span className="premium">Premium: R$ 559,00</span>
                        <span className="basic">Basic: R$ 419,00</span>
                    </div>
                </div>

                <div className="route-card winter">
                    <h3>🏔️ Friozinho na Serra</h3>
                    <p><strong>Duração:</strong> 5 horas</p>
                    <p><strong>Destino:</strong> Serra Negra + Morangos da Serra</p>
                    <p><strong>Época:</strong> Sugestão de inverno</p>
                    <p>Inclui chocolate quente e visita aos morangos (entrada e consumação não inclusos).</p>
                    <div className="prices">
                        <span className="premium">Premium: R$ 649,00</span>
                        <span className="basic">Basic: R$ 499,00</span>
                    </div>
                </div>

                <div className="route-card summer">
                    <h3>🍓 Piquenique na Serra</h3>
                    <p><strong>Duração:</strong> 5 horas</p>
                    <p><strong>Destino:</strong> Serra Negra + Morangos da Serra</p>
                    <p><strong>Época:</strong> Sugestão de verão</p>
                    <p>Experiência completa com piquenique e visita aos campos de morango.</p>
                    <div className="prices">
                        <span className="premium">Premium: R$ 649,00</span>
                        <span className="basic">Basic: R$ 499,00</span>
                    </div>
                </div>

                <div className="route-card">
                    <h3>💧 Rota das Águas</h3>
                    <p><strong>Duração:</strong> 5 horas</p>
                    <p><strong>Destino:</strong> Cachoeira Paraíso Perdido + Cachoeira das Palmeiras</p>
                    <p><strong>Observação:</strong> Não inclui consumação e acesso</p>
                    <p>Dupla dose de refrescância com duas cachoeiras incríveis.</p>
                    <div className="prices">
                        <span className="premium">Premium: R$ 649,00</span>
                        <span className="basic">Basic: R$ 499,00</span>
                    </div>
                </div>

                <div className="route-card extreme">
                    <h3>🏞️ Rota do Rio</h3>
                    <p><strong>Duração:</strong> 10 horas (dia inteiro)</p>
                    <p><strong>Destino:</strong> Cachoeira do Rio Morto</p>
                    <p><strong>Período:</strong> Setembro a fevereiro</p>
                    <p><strong>Requisitos:</strong> Mínimo de 4 quadriciclos, maior dificuldade de pilotagem</p>
                    <p>A mais desafiadora e completa das nossas aventuras!</p>
                    <div className="prices">
                        <span className="premium-only">Apenas Premium: R$ 1.200,00</span>
                    </div>
                </div>
            </div>

            <div className="additional-services">
                <h2>Serviços Adicionais</h2>
                
                <div className="service-extra">
                    <h3>🚗 Para quem possui quadriciclo ou veículo 4x4</h3>
                    <p>Oferecemos acompanhamento profissional para quem tem seu próprio equipamento:</p>
                    <ul>
                        <li><strong>Acompanhamento Basic:</strong> R$ 100,00</li>
                        <li><strong>Acompanhamento Premium:</strong> R$ 200,00</li>
                    </ul>
                </div>

                <div className="service-extra">
                    <h3>🧺 Cesta de Piquenique</h3>
                    <p>
                        Cestas gourmet preparadas pela <strong>@MaricotasGourmetGta</strong><br/>
                        Contato direto: <strong>(81) 9.9288-3177</strong><br/>
                        <em>Valores e pedidos diretamente com a empresa parceira.</em>
                    </p>
                </div>
            </div>

            <div className="booking-info">
                <h2>Como Agendar</h2>
                <ul>
                    <li>📅 Agendamento obrigatório com antecedência</li>
                    <li>💰 Reserva de 30% do valor da rota escolhida</li>
                    <li>⏰ Chegada 30 minutos antes para instruções</li>
                    <li>🆔 Maior de 18 anos para conduzir</li>
                    <li>👥 Acompanhante não paga adicional</li>
                </ul>
            </div>
        </section>
    );
}