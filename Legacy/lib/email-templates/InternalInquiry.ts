export const getInternalInquiryEmail = (data: {
  companyName?: string;
  yourName: string;
  emailAddress: string;
  phoneNumber?: string;
  projectDetails: string;
}) => {
  const { companyName, yourName, emailAddress, phoneNumber, projectDetails } = data;
  
  return `
    <h1>New Project Inquiry</h1>

    <p>You have received a new inquiry through your website.</p>

    <hr>

    <p><strong>Company:</strong> ${companyName || 'N/A'}</p>
    <p><strong>Name:</strong> ${yourName}</p>
    <p><strong>Email:</strong> ${emailAddress}</p>
    <p><strong>Phone:</strong> ${phoneNumber || 'N/A'}</p>

    <h2>Project Details</h2>
    <p>${projectDetails.replace(/\n/g, '<br>')}</p>
  `;
};
