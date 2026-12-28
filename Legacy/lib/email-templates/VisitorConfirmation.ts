
import { site } from "@/lib/content";

export const getVisitorConfirmationEmail = (yourName: string) => {
  return `
    <!DOCTYPE html>
<html lang="en" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="supported-color-schemes" content="light dark">
  <title>We've Received Your Inquiry</title>
  
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Montserrat:wght@700&display=swap" rel="stylesheet">
  <style>
    /* Custom Font Fallbacks for Outlook */
    h1 {
      font-family: 'Montserrat', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif !important;
    }
    body, table, td, p, span, a {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif !important;
    }

    /* Standard Dark Mode Fixes (Desktop/Tablet) */
    @media (prefers-color-scheme: dark) {
      .dark-logo-wrapper {
        background-color: transparent !important;
        padding: 0px !important;
        display: inline-block !important;
      }
    }

    /* Responsive overrides for mobile clients */
    @media screen and (max-width: 600px) {
      .outer-container {
        padding: 0px !important;
      }
      .content-card {
        width: 100% !important;
        border-radius: 0px !important;
      }
      .p-mobile {
        padding: 30px 16px 20px 16px !important; /* Adjusted bottom padding for logo container on mobile */
      }
      .header-cell {
        padding: 40px 16px 40px 16px !important;
      }
      .body-cell {
        padding: 0px 16px 14px 16px !important;
      }
      .footer-cell {
        padding: 24px 16px 20px 16px !important;
      }
      .footer-text-cell {
        padding: 0px 16px 34px 16px !important;
      }
      .header-logo {
        width: 115px !important;
        max-width: 115px !important;
      }
      .footer-logo {
        width: 32px !important;
        max-width: 32px !important;
      }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #ffffff; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">

  <div style="display: none; max-height: 0px; overflow: hidden; font-size: 1px; line-height: 1px; color: #ffffff;">
    Hi ${yourName}, We have successfully received your brief and our team is reviewing it.
    
    &zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;
  </div>

  <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f4f2f5;">
    <tr>
      <td align="center" class="outer-container" style="padding: 80px 10px;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0" width="100%" class="content-card" style="max-width: 540px; text-align: left; background-color: #ffffff; border-radius: 12px;">

          <tr>
            <td class="top-border" style="height: 12px; background-color: #1f1e1d; border-radius: 12px 12px 0px 0px;"></td>
          </tr>
          <tr>
            <td class="p-mobile logo-section-cell" style="padding: 24px 24px 30px 24px; background-color: #1f1e1d;">
              <div class="dark-logo-wrapper" style="display: inline-block;">
                <img
                  class="header-logo"
                  src="${site.url}/assets/images/logo/omlivion-logo-text-light.png"
                  alt="OMLIVION"
                  width="140"
                  style="border: 0; display: block; height: auto; max-width: 140px; color: #111111; font-size: 22px; font-weight: bold; letter-spacing: -0.5px;"
                >
              </div>
            </td>
          </tr>

          <tr>
            <td class="header-cell" style="padding: 60px 24px 34px 24px;">
              <h1 style="margin: 0; font-size: 26px; line-height: 32px; font-weight: 700; color: #7C6EF6; letter-spacing: -0.5px;">
                We've received your brief!
              </h1>
            </td>
          </tr>

          <tr>
            <td class="body-cell" style="padding: 0px 24px 14px 24px; font-size: 16px; line-height: 24px; color: #111111;">
              <p style="margin: 0 0 16px 0;">Hi <strong>${yourName}</strong>,</p>
              <p style="margin: 0 0 16px 0;">We've received your brief and are reviewing the details. A member of our team will get back to you as soon as possible, typically within 24 hours.</p>
              <p style="margin: 0 0 16px 0;">If your project includes additional requirements, documents, or examples, feel free to reply directly to this email.</p>
              <p style="margin: 0 0 16px 0;">We appreciate your interest and look forward to learning more about your project.</p>
              <p style="margin: 40px 0 0px 0;">Best regards,<br> <strong>Daniel Agu</strong> <br>Creative Director, Omlivion. </p>
            </td>
          </tr>

          <tr>
            <td style="padding-top: 32px;">
              <table
                role="presentation"
                border="0"
                cellpadding="0"
                cellspacing="0"
                width="100%"
                style="background-color: #1f1e1d; border-radius: 0px 0px 12px 12px;"
              >
                <tr>
                  <td class="footer-cell" style="padding: 32px 24px 24px 24px; font-size: 0; text-align: left; vertical-align: middle;">
                    
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="left" style="border-collapse: collapse;">
                      <tr>
                        <td style="vertical-align: middle; padding: 4px 0;">
                          <img
                            class="footer-logo"
                            src="${site.url}/assets/images/logo/omlivion-logo-icon-grey.png"
                            alt="Omlivion"
                            width="40"
                            style="display:block; border:0; height:auto; max-width: 40px;"
                          >
                        </td>
                      </tr>
                    </table>

                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="right" style="border-collapse: collapse;">
                      <tr>
                        <td style="padding: 11px 12px 11px 0; vertical-align: middle;">
                          <a href="https://x.com/omlivion" style="text-decoration: none; display: block;">
                            <img src="${site.url}/assets/images/socials/ri_twitter-x-fill-1.png" alt="X" width="18" style="display:block; border:0;">
                          </a>
                        </td>
                        <td style="padding: 11px 12px 11px 0; vertical-align: middle;">
                          <a href="https://www.instagram.com/omlivionofficial/" style="text-decoration: none; display: block;">
                            <img src="${site.url}/assets/images/socials/ri_instagram-line-1.png" alt="Instagram" width="18" style="display:block; border:0;">
                          </a>
                        </td>
                        <td style="padding: 11px 12px 11px 0; vertical-align: middle;">
                          <a href="https://linkedin.com/company/omlivion" style="text-decoration: none; display: block;">
                            <img src="${site.url}/assets/images/socials/ri_linkedin-box-fill-1.png" alt="LinkedIn" width="18" style="display:block; border:0;">
                          </a>
                        </td>
                        <td style="padding: 11px 0; vertical-align: middle;">
                          <a href="https://web.facebook.com/profile.php?id=61592344382846" style="text-decoration: none; display: block;">
                            <img src="${site.url}/assets/images/socials/ri_facebook-fill-1.png" alt="Facebook" width="18" style="display:block; border:0;">
                          </a>
                        </td>
                      </tr>
                    </table>

                  </td>
                </tr>

                <tr>
                  <td class="footer-text-cell" style="padding: 0px 24px 40px 24px; font-size: 12px; line-height: 18px; color: #a1a1aa;">
                    <p style="margin: 0 0 4px 0; color: #d1d1d6;">
                      &copy; ${new Date().getFullYear()} Omlivion. All rights reserved.
                    </p>
                    <p style="margin: 0; color: #7C6EF6;">
                      You received this email because you submitted a project inquiry through our website.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>


  `;
};
