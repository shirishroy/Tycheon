import qrImage from '../assets/CheckoutPage/QrCode.jpeg'

export default function CheckoutPage() {
  return (
    <div className="bg-[#F6F3EC] min-h-screen flex flex-col items-center px-4 py-10 mt-15">
      <div className="max-w-md w-full bg-[#F6F3EC] rounded-md ">
        {/* Instruction Text */}
        <p
          className="text-[#473423] mb-4"
          style={{
            fontFamily: 'Satoshi',
            fontWeight: 400,
            fontStyle: 'normal',
            fontSize: '14px',
            lineHeight: '16px',
            textAlign: 'left',
          }}
        >
          Please make the payment using the QR code below. If you have any queries, feel free to contact us.
        </p>

        {/* UPI Instruction */}
        <p
          className="text-[#473423] mb-6"
          style={{
            fontFamily: 'Satoshi',
            fontWeight: 400,
            fontStyle: 'normal',
            fontSize: '14px',
            lineHeight: '16px',
            textAlign: 'left',
          }}
        >
          You will recieve a confirmation <strong>mail</strong> from our team upon successfull completion of the payment within <strong>24 </strong> hour.
        </p>

        {/* QR Code */}
        <div className="w-full flex justify-center">
          <img src={qrImage} alt="QR Code" className="w-[420px] h-[550px] object-contain" />
        </div>
        <p
          className="text-[#473423] mt-6"
          style={{
            fontFamily: 'Satoshi',
            fontWeight: 400,
            fontStyle: 'normal',
            fontSize: '23px',
            lineHeight: '26px',
            textAlign: 'center',
          }}
        >
           <strong>ThankYou for shopping with us</strong> 
        </p>
      </div>
    </div>
  )
}
