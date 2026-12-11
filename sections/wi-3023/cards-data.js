window.sopCardSets = window.sopCardSets || {};

window.sopCardSets["wi-3023"] = {
  documentType: "WI",
  documentNumber: "3023",
  documentTitle: "Ray 1 - Return and Replacement Process",
  documentUrl:
    "https://swiftmedical.sharepoint.com/sites/DocumentManagementSystemSpace/SitePages/SOP--Swift-Ray-1-Returns-and-Replacements.aspx?web=1",
  linkLabel: "Open WI in SharePoint",
  description: "Swift Ray 1 returns and replacements",
  theme: {
    accent: "#2457a6",
    surface: "#ffffff",
    background: "#eef3fb",
    text: "#22385f",
  },
  cards: [
    {
      tag: "Title",
      title: "WI 3023",
      summary: "Ray 1 - Return and Replacement Process",
    },
    {
      tag: "Document",
      title: "Introduction",
      summary:
        "This procedure defines the steps for Ray 1 returns requested through an RMA, including the damage or issues that qualify for a complimentary replacement or incur a fee. It applies to all Swift Ray 1 devices shipped and distributed to customers that are returned under an RMA.",
      action: {
        label: "Open WI in SharePoint",
        url: "https://swiftmedical.sharepoint.com/sites/DocumentManagementSystemSpace/SitePages/SOP--Swift-Ray-1-Returns-and-Replacements.aspx?web=1",
      },
      sectionButtons: [
        { label: "5.1 Responsibilities", targetTag: "5.1 Step 1" },
        { label: "5.2 When is a Replacement Sent?", targetTag: "5.2" },
        { label: "5.3 Investigation Process", targetTag: "5.3 Step 1" },
      ],
    },
    {
      tag: "5.1 Step 1",
      title: "5.1 Step 1: Triage Service Requests",
      summary:
        "Customer Support triages service requests and assigns possible Ray hardware issues to Operations.",
    },
    {
      tag: "5.1 Step 2",
      title: "5.1 Step 2: Request an RMA Form",
      summary:
        "After Support and/or Operations determines the device should be returned, request that the customer submit an RMA form through Halo.",
      media: [
        {
          type: "image",
          src: "./sections/wi-3023/images/rma-form.svg",
          alt: "RMA Form: Submit RMA for Ray Devices",
          height: "11rem",
          fit: "contain",
        },
      ],
    },
    {
      tag: "5.1 Step 3",
      title: "5.1 Step 3: Receive and Investigate",
      summary:
        "When the returned device is received, ProdOps investigates observed damage and defects and documents the current disposition. Operations works with Growth/Customer Success on warranty coverage and client communication.",
    },
    {
      tag: "5.1 Step 4",
      title: "5.1 Step 4: Upload Investigation Results",
      summary:
        "ProdOps uploads investigation results to SharePoint as a copy of the Swift Ray 1 Failure Analysis Form identified in Section 2.",
    },
    {
      tag: "5.1 Step 5",
      title: "5.1 Step 5: Warranty Fee",
      summary:
        "If the warranty is void, Finance, Growth, or the Account Executive advises the customer that a fee is required.",
    },
    {
      tag: "5.1 Step 6",
      title: "5.1 Step 6: Assign Status and Quarantine",
      summary:
        "Assign a status based on the investigation, update all records and logs, and place the returned Ray 1, box, and contents in the quarantine cabinet unless marked for internal use.",
    },
    {
      tag: "5.1 Step 7",
      title: "5.1 Step 7: Close the Halo Ticket",
      summary: "ProdOps closes the Halo ticket once the investigation is complete.",
    },
    {
      tag: "5.2",
      title: "5.2: When is a Replacement Sent?",
      summary:
        "Replacement devices are provided to the customer according to Section 5 of SOP 0030: Servicing Provisions.",
      links: [
        {
          text: "SOP 0030: Servicing Provisions (QMS-SOP-0030)",
          url: "https://swiftmedical.sharepoint.com/sites/DocumentManagementSystemSpace/SitePages/SOPs/0030-SOP--Servicing-Provisions-[QMS-SOP-0030_F_].aspx",
        },
      ],
    },
    {
      tag: "Check",
      title: "Replacement procedure",
      summary: "Which procedure governs replacement devices?",
      question: {
        prompt: "Which procedure governs replacement devices?",
        choices: [
          { label: "SOP 0030: Servicing Provisions", value: "sop-0030" },
          { label: "SOP 0033: Control of Non-Conforming Product", value: "sop-0033" },
          { label: "SOP 0012: Control of Records", value: "sop-0012" },
        ],
        correctAnswer: "sop-0030",
        correctMessage: "Correct. Replacement devices are provided according to SOP 0030.",
        incorrectMessage: "Incorrect. Review Section 5.2 and SOP 0030: Servicing Provisions.",
      },
    },
    {
      tag: "5.3 Resources",
      title: "5.3 Investigation Resources",
      summary:
        "Review the Supplies & Tool Log and Inventory to identify the supplies and tools required for the investigation. Record all investigation actions in a copy of the Swift Ray 1 Failure Analysis Form.",
      links: [
        {
          text: "Supplies & Tool Log and Inventory (QMS-REC-2239)",
          url: "https://swiftmedical.sharepoint.com/:x:/r/sites/Operations/_layouts/15/Doc.aspx?sourcedoc=%7b01349826-3C78-4065-8EB7-E5E51817209E%7d&file=Supplies%20%26%20Tool%20Log%20and%20Inventory%20%5bQMS-REC-2239_D%5d.xlsx&action=default&mobileredirect=true",
        },
        {
          text: "Swift Ray 1 Failure Analysis Form (SIN-FRM-2472)",
          url: "https://swiftmedical.sharepoint.com/sites/DocumentManagementSystemSpace/SitePages/Templates/Sinatra-Failure-Analysis-Form[SIN-FRM-2472_A].aspx",
        },
      ],
    },
    {
      tag: "5.3 Step 1",
      title: "5.3 Step 1: Initial Inspection and Documentation",
      summary:
        "On receipt, conduct an initial visual inspection without altering or disassembling the device, replacing components, or opening protective covers. Before handling it, wear appropriate gloves (SUP-C001/C002) and disinfect the device and work surface with isopropyl alcohol (SUP-C023). Document its received condition with photographs, visible damage or deficiencies, and reported issues. Record whether it arrived in its original packaging and which accessories were received or missing, such as the alcove or charging cube.",
    },
    {
      tag: "5.3 Step 2",
      title: "5.3 Step 2: Functional Check",
      summary:
        "Attempt to fully charge and power on the device, then connect it to the Swift phone application. Record any step that cannot be completed.",
    },
    {
      tag: "5.3 Step 3",
      title: "5.3 Step 3: Root Cause Analysis",
      summary:
        "Complete an RCA based on the client-reported issue and the initial examination. Identify possible causes, define actions for each, and perform them to confirm whether a cause resulted in the defect.",
    },
    {
      tag: "5.3 Step 4",
      title: "5.3 Step 4: Investigation Conclusion",
      summary:
        "Document the root cause of a non-functional device, or record that it has no observable defects and is operating as expected.",
    },
    {
      tag: "5.3 Step 5",
      title: "5.3 Step 5: Determine Device State",
      summary:
        "Determine the device's final disposition according to SOP 0033: Control of Non-Conforming Product.",
      links: [
        {
          text: "SOP 0033: Control of Non-Conforming Product (QMS-SOP-0033)",
          url: "https://swiftmedical.sharepoint.com/sites/DocumentManagementSystemSpace/SitePages/SOPs/DMS-0033-SOP-Control-of-Non-Conforming-Product-[QMS-SOP-0033_E]-8747679745.aspx",
        },
      ],
    },
    {
      tag: "5.3 Exception",
      title: "5.3 Exception: Unopened Returns",
      summary:
        "If the device is returned unopened, unused, and with the original box shrink wrap intact, the RCA report may state that it will be kept for internal use without opening or inspecting it again. Include images in the RCA report showing that it remains in its original condition.",
    },
    {
      tag: "Quality Records",
      title: "Update Quality Records",
      summary:
        "Update the following records when devices are returned and investigated:",
      links: [
        {
          text: "Return Merchandise Authorization (RMA) Records",
          url: "https://swiftmedical.sharepoint.com/:u:/r/sites/DocumentManagementSystemSpace/SitePages/DMS-Return-Merchandise-Authorization-(RMA)-Records-8512209011.aspx?csf=1&web=1&e=NUzETg",
        },
        {
          text: "Prod Ops - Sinatra Inventory Assembled Devices (SIN-DHR-2152)",
          url: "https://swiftmedical.sharepoint.com/:x:/r/sites/Operations/Shared%20Documents/Ray%201%20(Sinatra)/Inventory/Prod%20Ops%20-%20Sinatra%20Inventory%20Assembled%20Devices%20(Device%20History%20Record)%20[SIN-DHR-2152_C].xlsx?d=w1daccc98b65343a2b28038dd1a8ae639&csf=1&web=1&e=Bu86Fd",
        },
        {
          text: "Hardware Return Log (QMS-REC-2372)",
          url: "https://swiftmedical.sharepoint.com/:x:/r/sites/Operations/Shared%20Documents/Ray%201%20(Sinatra)/Hardware%20Return%20Log%20[QMS-REC-2372_C].xlsx?d=w23d3df366d494a5d873e0016f63ff5df&csf=1&web=1&e=am4b4O",
        },
        {
          text: "Quarantine Product Log (QMS-REC-2166)",
          url: "https://swiftmedical.sharepoint.com/:x:/r/sites/Operations/Shared%20Documents/Regulatory/QMS%20Documents/Forms/Quarantine%20Product%20Log%20[QMS-REC-2166_B].xlsx?d=wf6ba34765b364af58a6bc540c0251620&csf=1&web=1&e=d2VMXQ",
        },
      ],
    },
    {
      tag: "Complete",
      title: "Complete!",
      summary:
        "Review the full work instruction while completing the return or replacement process.",
      action: {
        label: "Open WI in SharePoint",
        url: "https://swiftmedical.sharepoint.com/sites/DocumentManagementSystemSpace/SitePages/SOP--Swift-Ray-1-Returns-and-Replacements.aspx?web=1",
      },
    },
  ],
};
