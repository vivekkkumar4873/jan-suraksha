(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,27250,a=>{"use strict";var b=a.i(43476),c=a.i(22016),d=a.i(71645);let e={flooding:["Waterlogging or flooding","जलजमाव या बाढ़","It may damage homes and roads, block movement and spread disease.","इससे घरों और सड़कों को नुकसान, आने-जाने में रुकावट और बीमारी फैलने का खतरा है।","drain the water and inspect the area","पानी की निकासी कराएँ और स्थल की जाँच कराएँ"],drainage:["Blocked drain","नाली जाम","It may cause waterlogging, bad smell and disease.","इससे जलजमाव, दुर्गंध और बीमारी फैलने का खतरा है।","clean and repair the drain","नाली की सफ़ाई और मरम्मत कराएँ"],infrastructure:["Damaged public property","सार्वजनिक संपत्ति को क्षति","It may cause accidents and inconvenience to the public.","इससे दुर्घटना और आम लोगों को परेशानी हो सकती है।","inspect and repair the damage","स्थल की जाँच कर मरम्मत कराएँ"],water:["Water supply problem","जलापूर्ति की समस्या","Families may be left without safe drinking water.","इससे परिवारों को सुरक्षित पेयजल मिलने में कठिनाई हो सकती है।","restore safe water supply","सुरक्षित जलापूर्ति बहाल कराएँ"],fallen_tree:["Fallen tree","गिरा हुआ पेड़","It may block the road and endanger people and power lines.","इससे रास्ता बंद होने और लोगों व बिजली के तारों को खतरा हो सकता है।","remove the tree and check nearby power lines","पेड़ हटवाएँ और पास के बिजली तारों की जाँच कराएँ"],other:["Public problem","सार्वजनिक समस्या","It is affecting local people.","इससे स्थानीय लोग प्रभावित हो रहे हैं।","inspect the place and resolve the problem","स्थल की जाँच कर समस्या का समाधान कराएँ"]},f="mt-1 w-full rounded-xl border border-[#E4EBF2] bg-white p-3",g={flooding:"Flooding",drainage:"Blocked drain",infrastructure:"Damaged public property",water:"Water supply",fallen_tree:"Fallen tree",other:"Other problem"};a.s(["default",0,function(){let[a,h]=(0,d.useState)(""),[i,j]=(0,d.useState)(""),k="https://pgportal.gov.in",[l,m]=(0,d.useState)(""),[n,o]=(0,d.useState)(!1);return(0,b.jsx)("main",{className:"min-h-screen bg-[#F6FAFD] p-4 text-[#243447]",children:(0,b.jsxs)("div",{className:"mx-auto max-w-xl space-y-4",children:[(0,b.jsx)(c.default,{href:"/",className:"text-[#1769AA] underline",children:"Back to home"}),(0,b.jsx)("h1",{className:"rounded-3xl bg-gradient-to-br from-[#1769AA] to-[#0F766E] p-6 text-3xl font-bold text-white shadow-lg",children:"Public Complaint"}),(0,b.jsx)("p",{className:"rounded-xl border-2 border-[#D94343] bg-white p-3",children:"In immediate danger, call 112."}),(0,b.jsxs)("details",{open:!0,className:"rounded-2xl border border-[#E4EBF2] bg-white p-4",children:[(0,b.jsx)("summary",{className:"cursor-pointer text-lg font-bold text-[#1769AA]",children:"How to submit / शिकायत कैसे भेजें"}),(0,b.jsx)("ol",{className:"mt-3 list-decimal space-y-3 pl-5",children:[["Choose the problem type, your state, district and village or ward.","समस्या का प्रकार, राज्य, ज़िला और गाँव या वार्ड चुनें या लिखें।"],["Write what happened and since when.","क्या हुआ और कब से है, लिखें।"],["Tick the box and press Save report and prepare complaint.","बॉक्स पर निशान लगाएँ और Save report बटन दबाएँ।"],["Read the letter, add your name, then press Copy complaint.","पत्र पढ़ें, अपना नाम लिखें, फिर Copy complaint दबाएँ।"],["Open pgportal.gov.in, register or sign in, and choose Lodge Grievance.","pgportal.gov.in खोलें, रजिस्टर या लॉग-इन करें और शिकायत दर्ज करने का विकल्प चुनें।"],["Choose your state, paste the letter and submit.","अपना राज्य चुनें, पत्र पेस्ट करें और जमा करें।"],["Write down the registration number to track your complaint.","शिकायत की स्थिति देखने के लिए पंजीकरण संख्या लिखकर रखें।"]].map(([a,c])=>(0,b.jsxs)("li",{children:[a,(0,b.jsx)("br",{}),(0,b.jsx)("span",{className:"text-[#64748B]",children:c})]},a))}),(0,b.jsx)("p",{className:"mt-3 font-bold",children:"Need help? Ask a trusted family member. Never share your OTP or password with strangers."})]}),(0,b.jsxs)("form",{onSubmit:async function(a){var b;let c,d;a.preventDefault();let f=Object.fromEntries(new FormData(a.currentTarget));m((c=e[(b={...f,district:`${f.district}, ${f.state}`}).category]??e.other,d=new Date().toLocaleDateString("en-IN"),"hi"===b.language?`दिनांक: ${d}

सेवा में,
संबंधित लोक शिकायत निवारण पदाधिकारी,
ज़िला: ${b.district}

विषय: ${b.area} में ${c[1]} के शीघ्र समाधान हेतु आवेदन।

महोदय/महोदया,

एक जागरूक नागरिक होने के नाते मैं आपका ध्यान ${b.area}, ज़िला ${b.district} की एक समस्या की ओर आकर्षित करना चाहता/चाहती हूँ, जिस पर समय रहते कार्रवाई आवश्यक है। विवरण इस प्रकार है:

${b.description}
${b.since?`
यह समस्या ${b.since} से है।
`:""}
यह क्यों महत्वपूर्ण है:
${c[3]} बच्चों, बुज़ुर्गों और दिव्यांग जनों को ऐसी समस्या से विशेष कठिनाई हो सकती है। देरी होने पर इसे ठीक करना और कठिन तथा महँगा हो सकता है। सुरक्षित और सुचारु जन-सुविधाएँ हर निवासी के सम्मानजनक जीवन के लिए ज़रूरी हैं।

अतः आपसे अनुरोध है कि:
1. शीघ्र ${c[5]}।
2. ज़िम्मेदार विभाग को आवश्यक निर्देश दें।
3. की गई कार्रवाई की जानकारी मुझे दें।
4. शिकायत संख्या और समाधान की अनुमानित तिथि बताएँ।
5. ऐसे कदम उठाएँ कि यह समस्या दोबारा न हो।

आवश्यकता होने पर मैं स्थान दिखाने और अन्य जानकारी देने में सहयोग के लिए तैयार हूँ। आशा है कि आपका कार्यालय इस विषय पर संवेदनशीलता और तत्परता से ध्यान देगा।

आपके समय और जन-सेवा के लिए धन्यवाद।

भवदीय,
(आपका नाम)`:`Date: ${d}

To,
The concerned Public Grievance Redressal Officer,
District: ${b.district}

Subject: Request for early action on ${c[0].toLowerCase()} at ${b.area}

Respected Sir/Madam,

I am writing as a concerned member of the public to bring to your kind attention a problem at ${b.area}, ${b.district}, which needs timely action. The details are as follows:

${b.description}
${b.since?`
The problem has continued since ${b.since}.
`:""}
Why this matters:
${c[2]} Children, elderly people and persons with disabilities may find such a problem especially difficult. Delay may make it harder and costlier to fix. Safe and working public services are important for the dignity and daily life of every resident.

I therefore request you to:
1. ${c[4][0].toUpperCase()+c[4].slice(1)} at the earliest.
2. Direct the responsible department to act.
3. Inform me of the action taken.
4. Give a reference number and an expected date for resolution.
5. Take steps so that the problem does not happen again.

I am ready to help by showing the location and giving further information if required. I trust that your office will look into this matter with care and urgency.

Thank you for your time and service to the public.

Yours faithfully,
(Your name)`)),o(!0),h("");try{if(!(await fetch("https://jan-suraksha-source.onrender.com/v1/reports",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)})).ok)throw Error();h("Saved in JAN NAYVIKO. It has NOT been sent to the government yet. Use the steps below.")}catch{h("Could not save in JAN NAYVIKO. You can still send it to the government below.")}o(!1)},className:"space-y-4",children:[(0,b.jsxs)("label",{className:"block",children:["Type of problem",(0,b.jsx)("select",{name:"category",className:f,children:Object.entries(g).map(([a,c])=>(0,b.jsx)("option",{value:a,children:c},a))})]}),(0,b.jsxs)("label",{className:"block",children:["State or Union Territory",(0,b.jsxs)("select",{name:"state",required:!0,value:i,onChange:a=>j(a.target.value),className:f,children:[(0,b.jsx)("option",{value:"",children:"Choose…"}),"Andhra Pradesh,Arunachal Pradesh,Assam,Bihar,Chhattisgarh,Delhi,Goa,Gujarat,Haryana,Himachal Pradesh,Jharkhand,Karnataka,Kerala,Madhya Pradesh,Maharashtra,Manipur,Meghalaya,Mizoram,Nagaland,Odisha,Punjab,Rajasthan,Sikkim,Tamil Nadu,Telangana,Tripura,Uttar Pradesh,Uttarakhand,West Bengal,Andaman and Nicobar Islands,Chandigarh,Dadra and Nagar Haveli and Daman and Diu,Jammu and Kashmir,Ladakh,Lakshadweep,Puducherry".split(",").map(a=>(0,b.jsx)("option",{children:a},a))]})]}),(0,b.jsxs)("label",{className:"block",children:["District",(0,b.jsx)("input",{name:"district",required:!0,minLength:2,maxLength:60,className:f})]}),(0,b.jsxs)("label",{className:"block",children:["Village or ward (no home address)",(0,b.jsx)("input",{name:"area",required:!0,minLength:2,maxLength:80,className:f})]}),(0,b.jsxs)("label",{className:"block",children:["What happened? (no names or phone numbers)",(0,b.jsx)("textarea",{name:"description",required:!0,minLength:10,maxLength:500,rows:4,className:f})]}),(0,b.jsxs)("label",{className:"block",children:["Since when? (optional)",(0,b.jsx)("input",{name:"since",maxLength:40,placeholder:"3 days / 3 दिन",className:f})]}),(0,b.jsxs)("label",{className:"block",children:["Complaint language",(0,b.jsxs)("select",{name:"language",className:f,children:[(0,b.jsx)("option",{value:"en",children:"English"}),(0,b.jsx)("option",{value:"hi",children:"हिन्दी"})]})]}),(0,b.jsxs)("label",{className:"flex gap-2",children:[(0,b.jsx)("input",{type:"checkbox",required:!0}),(0,b.jsxs)("span",{children:["I am 18 or older and agree that this report is saved as explained in the"," ",(0,b.jsx)(c.default,{href:"/privacy",className:"underline",children:"privacy notice"}),"."]})]}),(0,b.jsx)("button",{disabled:n,className:"w-full rounded-xl bg-[#1769AA] p-4 font-bold text-white",children:n?"Saving…":"Save report and prepare complaint"})]}),(0,b.jsx)("p",{role:"status",className:"font-bold",children:a}),l&&(0,b.jsxs)("section",{className:"space-y-3 rounded-3xl border-t-8 border-[#1769AA] bg-gradient-to-b from-[#DCEEFF] to-white p-5 shadow-xl",children:[(0,b.jsx)("h2",{className:"text-2xl font-bold text-[#1769AA]",children:"📨 Your complaint letter is ready"}),(0,b.jsx)("textarea",{value:l,onChange:a=>m(a.target.value),rows:22,"aria-label":"Your complaint",className:"w-full rounded-2xl border border-[#E4EBF2] bg-[#FFFDF7] p-5 font-serif leading-7 shadow-inner"}),(0,b.jsx)("button",{onClick:async function(){try{await navigator.clipboard.writeText(l),h("Complaint copied. Paste it on the government portal.")}catch{h("Select the text and copy it yourself.")}},className:"w-full rounded-xl border-2 border-[#1769AA] p-3 font-bold text-[#1769AA]",children:"1. Copy complaint"}),(0,b.jsxs)("a",{href:k,target:"_blank",rel:"noreferrer",className:"block rounded-xl bg-[#0F766E] p-3 text-center font-bold text-white",children:["2. Open ","CPGRAMS (all India)"]}),"Bihar"===i&&(0,b.jsx)("a",{href:"tel:18003456284",className:"block text-center underline",children:"Or call 1800-345-6284 (Bihar, toll-free)"}),false,(0,b.jsx)("p",{className:"text-sm",children:"Keep the reference number from the government. JAN NAYVIKO is not a government app."})]})]})})}],27250)}]);