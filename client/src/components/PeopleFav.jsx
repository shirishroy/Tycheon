import { useNavigate } from 'react-router-dom';
import FavLeft from '../assets/HomePage/FavLeft.png';
import FavRight from '../assets/HomePage/FavRight.png';
import CardImage from '../assets/perfumes/BlackVanile.png'; // Make sure this is intentional
import perfumes from '../data/perfumes.json';

const PeoplesFav = () => {
  const navigate = useNavigate();
  const FavPerfume = perfumes[0]; // Use your preferred perfume here

  const handleCardClick = () => {
    navigate(`/product/${FavPerfume.id}`);
  };

  return (
    <div className="bg-[#F6F3EC] w-full flex flex-col items-center px-4 md:px-10 lg:px-20 py-16 gap-20">
      
      {/* Top Section */}
      <div className="flex flex-row items-center justify-between w-full gap-8">
        
        {/* Card with Image */}
        <div
  className="w-[195px] h-[140px] cursor-pointer overflow-hidden"
  onClick={handleCardClick}
  style={{ transition: "all 300ms ease-out" }}
>
  <img
    src={CardImage}
    alt="People's Fav Card"
    className="w-full h-full object-cover block"
  />
</div>


        {/* Right Section */}
        <div className="flex flex-col items-start text-left space-y-3 max-w-xs">
          <h2 className="font-['Inknut_Antiqua'] font-bold text-[16px] leading-[16px] text-[#473423]">
            People’s Fav
          </h2>
          <p className="font-['Satoshi'] text-[13px] font-normal leading-[16px] text-[#473423]">
          Discover what everyone’s<br />
           
            whispering about.<br />
            
          </p>
          <button
  onClick={() => navigate(`/product/${FavPerfume.id}`)}
  className="mt-2 px-6 py-1.5 border border-black rounded-full w-[156px] h-[43px] text-center transition-all duration-100 ease-in"
  style={{
    fontFamily: '"Inknut Antiqua", serif',
    fontWeight: 500,
    fontSize: '13.67px',
    lineHeight: '22.99px',
    letterSpacing: '0%',
    boxShadow: '0px 4px 4px 0px #00000040',
  }}
>
  Explore More
</button>

        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col items-center w-full relative">
        <div className="flex items-center justify-center w-full relative">
          <img
            src={FavLeft}
            alt="Left Bracket"
            className="absolute left-0 w-[30px]  h-[150px] object-contain"
          />
          <div className="flex flex-col items-center px-10 text-center">
            <h2 className="font-['Inknut_Antiqua'] font-bold text-[16px] leading-[16px] text-[#473423]">
              Every Scent, a Story
            </h2>
            <p className="font-['Satoshi'] font-medium text-[14.6px] leading-[24px] max-w-[600px] mt-2 text-[#473423]">
              Each fragrance tells a story. From top to base notes, we’ll soon unveil the origins,
              ingredients, and feelings behind every blend — so you can wear the memory, not just the scent.
            </p>
          </div>
          <img 
            src={FavRight}
            alt="Right Bracket"
            className="absolute right-0 w-[30px] h-[150px] object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default PeoplesFav;
