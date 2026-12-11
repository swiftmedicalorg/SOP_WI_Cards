window.sopCardSets = window.sopCardSets || {};

const man10Images = "./sections/man-10/images/";
const man10Url =
  "https://swiftmedical.sharepoint.com/sites/DocumentManagementSystemSpace/SitePages/DMS-Draft--Quality-Manual-%5BQMS-MAN-0010_P%5D-10194223746.aspx";

window.sopCardSets["man-10"] = {
  documentType: "MAN",
  documentNumber: "10",
  documentTitle: "Introduction to the Quality Management System",
  documentUrl: man10Url,
  linkLabel: "Open Quality Manual in SharePoint",
  description: "Introduction to Medical Device Regulatory Affairs and the Swift Medical QMS",
  theme: {
    accent: "#0057B8",
    surface: "#ffffff",
    background: "#F0F3F8",
    text: "#2E3C63",
  },
  cards: [
    {
      tag: "Title",
      title: "MAN 10",
      summary: "Introduction to the Quality Management System",
      media: [
        {
          type: "image",
          src: man10Images + "swift-logo.png",
          alt: "Swift logo",
        },
      ],
    },
    {
      tag: "Introduction",
      title: "Introduction",
      summary:
        "Introduction to Medical Device Regulatory Affairs. Initial release: January 10, 2019. Last updated: May 6th 2026.",
      media: [
        {
          type: "image",
          src: man10Images + "intro-medical-technology.png",
          alt: "Introduction to Medical Device Regulatory Affairs",
        },
        {
          type: "button",
          src: man10Url,
          buttonLabel: "Open Quality Manual in SharePoint",
        },
      ],
    },
    {
      tag: "Agenda",
      title: "Agenda",
      summary:
        "1. Background\n2. Swift Medical Products\n3. Medical Device Classification\n4. What is a QMS? Why do we need a QMS?\n5. Quality Manual\n6. Swift Medical's Quality Policy\n7. Quality Objectives\n8. Organization Chart\n9. Management Representative\n10. Document Management Process\n11. Reportable complaints",
    },
    {
      tag: "Background",
      title: "Background",
      summary:
        "Swift Medical is a private company, established in Toronto, Canada in 2015 with the mission of being the world leader in wound care management.\n\nOur primary business is to manufacture and distribute software and adhesive markers for the area of wound care. Our products are intended for distribution to clinical end users at hospitals, home health agencies, skilled nursing facilities and wound care agencies.",
    },
    {
      tag: "Classification",
      title: "Medical Device Classification",
      summary: "Medical devices are classified via risk assessment.",
      media: [
        {
          type: "image",
          src: man10Images + "risk-based-classification.png",
          alt: "Risk based classification system from Class I (lowest risk) to Class IV (highest risk)",
          caption: "Level of regulation is defined by the classification of the product.",
        },
      ],
    },
    {
      tag: "Products",
      title: "HealX Fiducial Markers",
      summary: "FDA: Class I\nHealth Canada: Class I",
      media: [
        {
          type: "image",
          src: man10Images + "healx-fiducial-markers.png",
          alt: "HealX fiducial markers",
          caption: "HealX Fiducial Markers",
        },
      ],
    },
    {
      tag: "Products",
      title: "Swift Skin & Wound",
      summary: "FDA: Class I\nHealth Canada: Class II",
      media: [
        {
          type: "image",
          src: man10Images + "swift-skin-wound-app.png",
          alt: "Swift Skin & Wound app",
          caption: "Swift Skin & Wound",
        },
      ],
    },
    {
      tag: "Products",
      title: "Swift Skin & Wound: Risk Status",
      summary: "FDA: Class I\nHealth Canada: Class II",
      media: [
        {
          type: "image",
          src: man10Images + "swift-skin-wound-risk-status.png",
          alt: "Swift Skin & Wound risk status",
          caption: "Swift Skin & Wound",
        },
      ],
    },
    {
      tag: "Products",
      title: "Swift Ray 1",
      summary:
        "FDA:\nPreviously: QCR, FXN Class I (510k exempt)\nAs of 2026: QJF (bacterial quantification) Class II, FXN (Thermal) subsequent code\n\nHealth Canada: Class II",
      media: [
        {
          type: "image",
          src: man10Images + "swift-ray-attach-capture-analyze.png",
          alt: "Swift Ray 1: attach, capture and analyze",
          caption: "Ray 1",
        },
      ],
    },
    {
      tag: "Products",
      title: "Swift Ray 2",
      summary:
        "FDA:\nPreviously: QCR, FXN Class I (510k exempt)\nAs of 2026: QJF (bacterial quantification) Class II, FXN (Thermal) subsequent code\n\nHealth Canada: Class II",
      media: [
        {
          type: "image",
          src: man10Images + "swift-ray-2.png",
          alt: "Swift Ray 2 attached to a phone",
          caption: "Ray 2",
        },
      ],
    },
    {
      tag: "Certifications",
      title: "Certifications",
      summary:
        "Swift Medical currently is certified with:\n• ISO 13485:2016 Medical devices\n• MDSAP (Medical Device Single Audit Program)",
      media: [
        {
          type: "image",
          src: man10Images + "iso-13485-mdsap-certificates.png",
          alt: "ISO 13485:2016 and MDSAP certificates for Swift Medical Inc.",
        },
      ],
    },
    {
      tag: "QMS",
      title: "What is a QMS? Why do we need a QMS?",
      summary:
        "QMS = Quality Management System\n• Formalized system\n• Documents processes, procedures, responsibilities\n\nGoals to continually:\n• Achieve quality policies & objectives\n• Meet customer & regulatory requirements\n• Improve effectiveness and efficiency\n\nBenefits: process improvement, standard operating procedure, produce quality medical devices, facilitating training, consistent results, reducing wastes (re-work, non-conformances).",
    },
    {
      tag: "Check",
      title: "Classification Check",
      summary: "How are medical devices classified?",
      question: {
        prompt: "How are medical devices classified?",
        choices: [
          { label: "By risk assessment", value: "risk" },
          { label: "By the size of the company", value: "company-size" },
          { label: "By the number of users", value: "users" },
        ],
        correctAnswer: "risk",
        correctMessage: "Correct. Medical devices are classified via risk assessment.",
        incorrectMessage: "Review the Medical Device Classification card.",
      },
    },
    {
      tag: "DMS",
      title: "Swift's Document Management System (DMS)",
      summary: "Current DMS: SharePoint (Nov, 2025).",
      media: [
        {
          type: "image",
          src: man10Images + "sharepoint-logo.png",
          alt: "SharePoint logo",
        },
      ],
    },
    {
      tag: "DMS",
      title: "Document Management System Space",
      summary: "Current DMS: SharePoint (Nov, 2025).",
      media: [
        {
          type: "image",
          src: man10Images + "sharepoint-dms-home.png",
          alt: "Document Management System Space home page in SharePoint",
        },
      ],
    },
    {
      tag: "Hierarchy",
      title: "QMS Documentation Hierarchy",
      summary:
        "1. Quality Manual\n2. Standard Operating Procedures (SOP)\n3. Work instructions (WI): very detailed description of specific tasks, with step-by-step instructions on how to do them\n4. Quality Records",
      media: [
        {
          type: "image",
          src: man10Images + "qms-documentation-hierarchy.png",
          alt: "QMS documentation hierarchy pyramid: Quality Manual, SOPs, work instructions, quality records",
        },
      ],
    },
    {
      tag: "Quality Manual",
      title: "Quality Manual",
      summary:
        "• Divided into logical sections and subsections representing all quality systems processes.\n• Each subsection defines general policies and basic principles for the pertinent quality system process.\n• Defines the application of the QMS and acts as a guide for internal and external auditors.",
      media: [
        {
          type: "button",
          src: man10Url,
          buttonLabel: "Open Quality Manual in SharePoint",
        },
      ],
    },
    {
      tag: "Check",
      title: "Documentation Hierarchy Check",
      summary: "Which document sits at the top of the QMS documentation hierarchy?",
      question: {
        prompt: "Which document sits at the top of the QMS documentation hierarchy?",
        choices: [
          { label: "Quality Manual", value: "quality-manual" },
          { label: "Work instructions", value: "work-instructions" },
          { label: "Quality Records", value: "quality-records" },
        ],
        correctAnswer: "quality-manual",
        correctMessage: "Correct. The Quality Manual is level 1 of the hierarchy.",
        incorrectMessage: "Review the QMS Documentation Hierarchy card.",
      },
    },
    {
      tag: "Policy",
      title: "Swift Medical's Quality Policy",
      summary:
        "Swift Medical is committed:\n• To maintain compliance with all applicable medical device regulations for jurisdictions in which Swift's products are registered and marketed\n• To meet & exceed customer expectations in providing safe and effective products in a rapidly changing global technology environment through development and integration of innovative devices and processes\n• To maintain the effectiveness and improve the QMS processes so that we can ensure all Swift products are designed & manufactured to customer, regulatory and quality requirements\n\nThe Management Team endorses this Quality Policy as the guiding principle of Swift Medical Inc.",
    },
    {
      tag: "Objectives",
      title: "Quality Objectives",
      summary:
        "Provides direction and priorities for the continual improvements and effectiveness maintenance efforts. Metrics used include customer satisfaction numbers, audit results, product inventory etc. Quality Objectives tie back to Swift's Quality Policies.\n\nOBJECTIVE 2026-01: Launch customer surveys for SW2 post release\nOBJECTIVE 2026-02: Maintain 100% lot traceability for HealX and Swift Ray 1 production\nOBJECTIVE 2026-03: Maintain adequate HealX inventory levels to meet customer demands and adjust as required based on customer growth\nOBJECTIVE 2026-04: To ensure quality agreements are established with 100% of critical suppliers\nOBJECTIVE 2026-05: No recalls and no MPRs",
    },
    {
      tag: "Organization",
      title: "Organizational Chart",
      summary:
        "Located in ChartHop.\n\nPurpose: To demonstrate the interrelation of all personnel who manage, perform and verify work affecting the quality of Swift's products.",
      media: [
        {
          type: "button",
          src: "https://app.charthop.com/swiftmedical/org?data=department",
          buttonLabel: "Open the organizational chart",
        },
      ],
    },
    {
      tag: "Management",
      title: "Management Representative",
      summary:
        "A member of management who is appointed by top management to have the responsibility and authority to:\n• ensure that processes needed for the QMS are established, implemented and maintained;\n• report to top management on the performance of the QMS and any need for improvement;\n• ensure the promotion and awareness of regulatory and customer requirements throughout the organization.\n\nAt Swift Medical, the Management Representative is Jass Nijjar.",
    },
    {
      tag: "Check",
      title: "Management Representative Check",
      summary: "Who is Swift Medical's Management Representative?",
      question: {
        prompt: "Who is Swift Medical's Management Representative?",
        choices: [
          { label: "Jass Nijjar", value: "jass-nijjar" },
          { label: "Mackenzie de Freitas", value: "mackenzie-de-freitas" },
          { label: "Tenzin Yangzom", value: "tenzin-yangzom" },
        ],
        correctAnswer: "jass-nijjar",
        correctMessage: "Correct. At Swift Medical, the Management Representative is Jass Nijjar.",
        incorrectMessage: "Review the Management Representative card.",
      },
    },
    {
      tag: "Process Map",
      title: "Quality System Process Map",
      summary: "The sequence and interrelation of the quality system processes.",
      media: [
        {
          type: "image",
          src: man10Images + "quality-system-process-map-slide.jpeg",
          alt: "Quality System Process Map",
        },
      ],
    },
    {
      tag: "Process Map",
      title: "Quality System Process Map (Quality Manual)",
      summary: "Quality Manual, section 4.1.1.",
      media: [
        {
          type: "image",
          src: man10Images + "quality-manual-process-map.png",
          alt: "Quality System Process Map from the Quality Manual",
        },
      ],
    },
    {
      tag: "Documents",
      title: "Document Creation and Approval",
      summary:
        "Applies to any material with any medical claims, and anything with new claims about the product or company that is going to be presented, published, marketed or sent to customers.\n\nIncludes, but is not limited to:\n• Claims regarding the intended use of the product\n• Claims that mention performance or accuracy of measurement\n• Claims that our app improves clinical outcomes (e.g. healing outcomes, reduces number of wounds, quality of life documentation etc)\n• Statistical claims (on the Swift app)\n• Regulatory claims",
    },
    {
      tag: "Documents",
      title: "Document Number Reservation",
      summary:
        "Create a new draft document or revise an existing document by following SOP: Document Controls [QMS-SOP-0011].\n\nFill out the form to reserve a document number. This document number is to be placed on the document.",
      media: [
        {
          type: "button",
          src: "https://forms.office.com/pages/responsepage.aspx?id=WJPPwD5bKkuBnkJxUiCaUdr8hFtVDs1JlFWsoCQnY2tUQkZGUDBXSTQ4NTZITUJJSFJHTVhMU1pWVSQlQCN0PWcu",
          buttonLabel: "Reserve a document number",
        },
      ],
    },
    {
      tag: "Documents",
      title: "Approval Process Overview",
      summary:
        "1. Drafts should be circulated with all reviewers for review of:\n• Clinical style content\n• New value propositions\n• Medical Device Claims\n2. Once all comments/suggestions made by reviewers have been actioned/resolved, the draft enters into the Design phase.\n3. ONLY the final document (with both content AND design finalized) should be uploaded onto Confluence to capture formal approval.\n4. Once approved, the document can be published and distributed to customers.",
    },
    {
      tag: "Complaints",
      title: "Complaints",
      summary:
        "For \"critical\" or \"serious\" issues, initiate an investigation and respond to the complaint originator within 1 business day regarding the status of the investigation (e.g. proposed resolution path if known, target timeline for resolution).\n\nSwift Medical will use reasonable efforts to resolve the complaint within 2 business days for critical issues, and within 10 business days for serious issues.\n\nModerate and minor issues may be resolved in the next product update or release, at the discretion of Swift Medical.",
    },
    {
      tag: "Check",
      title: "Complaints Check",
      summary: "How quickly should you respond to the originator of a critical or serious complaint?",
      question: {
        prompt: "How quickly should you respond to the originator of a critical or serious complaint about the status of the investigation?",
        choices: [
          { label: "Within 1 business day", value: "1-day" },
          { label: "Within 10 business days", value: "10-days" },
          { label: "In the next product release", value: "next-release" },
        ],
        correctAnswer: "1-day",
        correctMessage:
          "Correct. Respond within 1 business day. Critical issues are resolved within 2 business days and serious issues within 10.",
        incorrectMessage: "Review the Complaints card.",
      },
    },
    {
      tag: "Complaints",
      title: "Reportable Complaints",
      summary:
        "The complaint log entry is recorded as \"REPORTABLE\" when an event meets the device reporting criteria in the applicable jurisdiction. Reportable complaints are further investigated.\n\nOver and above the required conditions for recording non-reporting complaints, reportable complaints must assess:\n• Was there a failure to meet specifications?\n• Was the device utilized for treatment or diagnosis?\n• Was the reported incident or adverse effect in any way related to the device?",
    },
    {
      tag: "Complete",
      title: "Thank You!",
      summary:
        "Thank you for choosing to be a part of the Swift team! The Quality Management System is everyone's responsibility.",
      media: [
        {
          type: "image",
          src: man10Images + "swift-bolt-icon.png",
          alt: "Swift lightning bolt icon",
        },
      ],
    },
  ],
};
