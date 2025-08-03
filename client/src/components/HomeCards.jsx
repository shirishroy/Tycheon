import CardsUp from '../assets/HomePage/CardsUp.png';
import CardsDown from '../assets/HomePage/CardsDown.png';
import Card1 from '../assets/HomePage/Card1.png';
import Card2 from '../assets/HomePage/Card2.png';
import Card3 from '../assets/HomePage/Card3.png';

export default function HomeCards() {
  const cardData = [
    {
      image: Card1,
      heading: 'Luxury within Reach',
      text: 'Experience high-end sophistication without the markup.',
    },
    {
      image: Card2,
      heading: 'Unforgettable',
      text: 'Sophisticated scents elevated with\nSkin-enhancing pheromones for lasting impact.',
    },
    {
      image: Card3,
      heading: 'Crafted to Last',
      text: 'Long-lasting fragrances built for Indian climates',
    },
  ];

  return (
    <div className="bg-[#F6F3EC] w-full flex flex-col items-center">
      {/* Top Decoration */}
      <img
        src={CardsUp}
        alt="Top Decoration"
        className="w-[142.16px] h-[14.46px] mt-8 "
        style={{ marginBottom: '39px' }}
      />

      {/* Cards Section */}
      <div className="w-full flex flex-wrap justify-between bg-[#A5998B1A] shadow-md">
        {cardData.map((card, index) => (
          <div
            key={index}
            className="flex flex-col items-center bg-[#A5998B1A] shadow-md h-[247px] sm:h-[247px] w-[33.333%] sm:w-full px-2"
          >
            {/* Top Image */}
            <img
              src={card.image}
              alt={`Card ${index + 1}`}
              className="w-[32.62px] h-[38px] mt-6 mb-5"
            />

            {/* Heading */}
            <h3
              className="text-[14px] font-bold leading-[16px] text-left px-2 mb-3"
              style={{
                fontFamily: 'Satoshi',
                color: '#473423',
                fontWeight: 700,
              }}
            >
              {card.heading}
            </h3>

            {/* Description */}
            <p
              className="text-[12px] leading-[16px] text-left whitespace-pre-wrap px-2"
              style={{
                fontFamily: 'Satoshi',
                fontWeight: 400,
                color: '#473423',
              }}
            >
              {card.text}
            </p>
          </div>
        ))}
      </div>

      {/* Bottom Decoration */}
      <img
        src={CardsDown}
        alt="Bottom Decoration"
        className="w-[142.16px] h-[14.46px] mt-8 mb-4"
        style={{ marginTop: '39px' }}
      />
    </div>
  );
}
