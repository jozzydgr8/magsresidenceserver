const sendEmail = require('../../config/mailer');

const sendBookingEmails = async ({
  booking,
  apartment,
  checkIn,
  checkOut,
  paidAmount,
  paymentReference,
}) => {
  let customerEmailResult;
  let adminEmailResult;

  try {
    console.log('SENDING BOOKING CONFIRMATION EMAIL...');

    customerEmailResult = await sendEmail({
      recipient_email: booking.guest.email,

      subject: `Booking Confirmation - ${booking.bookingReference}`,

      message: `
        <div style="
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: auto;
        ">

          <h2 style="
            color: #b08d57;
            margin-bottom: 20px;
          ">
            Booking Confirmed
          </h2>

          <p>
            Dear ${booking.guest.name},
          </p>

          <p>
            Thank you for your booking.
            Your payment has been successfully received
            and your reservation is confirmed.
          </p>

          <div style="
            background: #f7f7f7;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
          ">

            <p>
              <strong>Booking Reference:</strong>
              <br>
              ${booking.bookingReference}
            </p>

            <p>
              <strong>Apartment:</strong>
              <br>
              ${apartment.title}
            </p>

            <p>
              <strong>Check-in:</strong>
              <br>
              ${checkIn.toLocaleDateString()}
            </p>

            <p>
              <strong>Check-out:</strong>
              <br>
              ${checkOut.toLocaleDateString()}
            </p>

            <p>
              <strong>Total Amount:</strong>
              <br>
              ₦${paidAmount.toLocaleString()}
            </p>

          </div>

          <p>
            Please keep your booking reference
            for your records.
          </p>

          <h3 style="
            color: #b08d57;
            letter-spacing: 1px;
          ">
            ${booking.bookingReference}
          </h3>

          <p>
            We look forward to welcoming you.
          </p>

          <p>
            Kind regards,<br>
            <strong>Mags Residences</strong>
          </p>

        </div>
      `,
    });

    console.log('BOOKING CONFIRMATION EMAIL SENT SUCCESSFULLY');
    console.log('Email Result:', customerEmailResult);
  } catch (customerEmailError) {
    console.error('======================================');
    console.error('BOOKING CONFIRMATION EMAIL FAILED');
    console.error(customerEmailError);
    console.error('======================================');
  }

  try {
    adminEmailResult = await sendEmail({
      recipient_email: process.env.webusername,

      subject: `New Booking Received - ${booking.bookingReference}`,

      message: `
        <div style="
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: auto;
        ">

          <h2 style="
            color: #b08d57;
            margin-bottom: 20px;
          ">
            New Booking Payment Received
          </h2>

          <p>
            A new booking has been successfully paid for
            and confirmed.
          </p>

          <div style="
            background: #f7f7f7;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
          ">

            <p>
              <strong>Booking Code:</strong>
              <br>
              ${booking.bookingReference}
            </p>

            <p>
              <strong>Guest Name:</strong>
              <br>
              ${booking.guest.name}
            </p>

            <p>
              <strong>Guest Email:</strong>
              <br>
              ${booking.guest.email}
            </p>

            <p>
              <strong>Guest Phone:</strong>
              <br>
              ${booking.guest.phone}
            </p>

            <p>
              <strong>Apartment:</strong>
              <br>
              ${apartment.title}
            </p>

            <p>
              <strong>Check-in:</strong>
              <br>
              ${checkIn.toLocaleDateString()}
            </p>

            <p>
              <strong>Check-out:</strong>
              <br>
              ${checkOut.toLocaleDateString()}
            </p>

            <p>
              <strong>Amount Paid:</strong>
              <br>
              ₦${paidAmount.toLocaleString()}
            </p>

            <p>
              <strong>Payment Reference:</strong>
              <br>
              ${paymentReference}
            </p>

          </div>

          <p>
            The reservation has been added to the system.
          </p>

          <p>
            Kind regards,<br>
            <strong>Mags Residences System</strong>
          </p>

        </div>
      `,
    });

    console.log('ADMIN BOOKING NOTIFICATION EMAIL SENT SUCCESSFULLY');
    console.log('Admin Email Result:', adminEmailResult);
  } catch (adminEmailError) {
    console.error('ADMIN BOOKING NOTIFICATION EMAIL FAILED:', adminEmailError);
  }

  return {
    customerEmailResult,
    adminEmailResult,
  };
};

module.exports = sendBookingEmails;
