import React from 'react'

const StoriesPage = () => {
  return (
    <div className="bg-[#F6F3EC] min-h-screen flex flex-col items-center px-4 py-12 mt-10">
      {/* Our Story Title */}
      <h1
        className="text-center text-[#473423]"
        style={{
          fontFamily: 'Inknut Antiqua',
          fontWeight: 500,
          fontStyle: 'Medium',
          fontSize: '24px',
          lineHeight: '31.02px',
        }}
      >
        Our Story
      </h1>

      {/* How it all began */}
      <h2
        className="text-center text-[#473423] mt-1"
        style={{
          fontFamily: 'Satoshi',
          fontWeight: 500,
          fontStyle: 'Medium',
          fontSize: '14px',
          lineHeight: '31.02px',
        }}
      >
        How it all began...
      </h2>

      {/* Spacer */}
      <div className="mt-14" />

      {/* Fragrance is personal */}
      <h3
        className="text-center text-[#473423]"
        style={{
          fontFamily: 'Inknut Antiqua',
          fontWeight: 700,
          fontStyle: 'Bold',
          fontSize: '16px',
          lineHeight: '16px',
        }}
      >
        Fragrance is personal
      </h3>

      {/* Paragraph */}
      <p
        className="text-center text-[#473423] mt-6 max-w-[640px] px-10"
        style={{
          fontFamily: 'Satoshi',
          fontWeight: 500,
          fontStyle: 'Medium',
          fontSize: '14px',
          lineHeight: '24px',
        }}
      >
        It’s how you express a part of yourself without saying a word. In this section, we invite you to choose by feeling rather than formula. Each visual, the pattern, color, and texture — is crafted 
to evoke a mood.

<br></br>
<br></br>
Tycheon was born from a refusal to accept the temporary. We believed the most captivating scents shouldn't be the most fleeting. Our first attempt to solve this, a wax-infused formula, was a lesson in innovation—it showed us what the market wasn't ready for.
<br></br>
<br></br>
But our conviction was strong. That passion attracted an early investment, allowing us to dive back into research and development. This time, we perfected a unique formulation that delivered the longevity we had chased from day one.
<br></br>
<br></br>
Armed with a product we knew was exceptional and inspired by the timeless perfume heritage of Mysore, we built our story from the ground up at events like TEDx and Aatmatrisha’24.
<br></br>
<br></br>
Tycheon is the result: a fragrance built on resilience, crafted to create a lasting impression.
      </p>
    </div>
  )
}

export default StoriesPage
