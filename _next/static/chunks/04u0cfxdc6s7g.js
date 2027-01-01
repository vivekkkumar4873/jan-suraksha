(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,27250,a=>{"use strict";var b=a.i(43476),c=a.i(22016),d=a.i(71645);let e={flooding:["Waterlogging or flooding","जलजमाव या बाढ़","It may damage homes and roads, block movement and spread disease.","इससे घरों और सड़कों को नुकसान, आने-जाने में रुकावट और बीमारी फैलने का खतरा है।","drain the water and inspect the area","पानी की निकासी कराएँ और स्थल की जाँच कराएँ"],drainage:["Blocked drain","नाली जाम","It may cause waterlogging, bad smell and disease.","इससे जलजमाव, दुर्गंध और बीमारी फैलने का खतरा है।","clean and repair the drain","नाली की सफ़ाई और मरम्मत कराएँ"],infrastructure:["Damaged public property","सार्वजनिक संपत्ति को क्षति","It may cause accidents and inconvenience to the public.","इससे दुर्घटना और आम लोगों को परेशानी हो सकती है।","inspect and repair the damage","स्थल की जाँच कर मरम्मत कराएँ"],water:["Water supply problem","जलापूर्ति की समस्या","Families may be left without safe drinking water.","इससे परिवारों को सुरक्षित पेयजल मिलने में कठिनाई हो सकती है।","restore safe water supply","सुरक्षित जलापूर्ति बहाल कराएँ"],fallen_tree:["Fallen tree","गिरा हुआ पेड़","It may block the road and endanger people and power lines.","इससे रास्ता बंद होने और लोगों व बिजली के तारों को खतरा हो सकता है।","remove the tree and check nearby power lines","पेड़ हटवाएँ और पास के बिजली तारों की जाँच कराएँ"],other:["Public problem","सार्वजनिक समस्या","It is affecting local people.","इससे स्थानीय लोग प्रभावित हो रहे हैं।","inspect the place and resolve the problem","स्थल की जाँच कर समस्या का समाधान कराएँ"]},f="mt-1 w-full rounded-xl border border-[#E4EBF2] bg-white p-3",g={flooding:"Flooding",drainage:"Blocked drain",infrastructure:"Damaged public property",water:"Water supply",fallen_tree:"Fallen tree",other:"Other problem"};a.s(["default",0,function(){let[a,h]=(0,d.useState)(""),[i,j]=(0,d.useState)(""),[k,l]=(0,d.useState)(!1);return(0,b.jsx)("main",{className:"min-h-screen bg-[#F6FAFD] p-4 text-[#243447]",children:(0,b.jsxs)("div",{className:"mx-auto max-w-xl space-y-4",children:[(0,b.jsx)(c.default,{href:"/",className:"text-[#1769AA] underline",children:"Back to home"}),(0,b.jsx)("h1",{className:"rounded-3xl bg-gradient-to-br from-[#1769AA] to-[#0F766E] p-6 text-3xl font-bold text-white shadow-lg",children:"Public Complaint"}),(0,b.jsx)("p",{className:"rounded-xl border-2 border-[#D94343] bg-white p-3",children:"In immediate danger, call 112."}),(0,b.jsxs)("form",{onSubmit:async function(a){let b,c;a.preventDefault();let d=Object.fromEntries(new FormData(a.currentTarget));j((b=e[d.category]??e.other,c=new Date().toLocaleDateString("en-IN"),"hi"===d.language?`दिनांक: ${c}

सेवा में,
संबंधित लोक शिकायत निवारण पदाधिकारी,
ज़िला: ${d.district}

विषय: ${d.area} में ${b[1]} के शीघ्र समाधान हेतु आवेदन।

महोदय/महोदया,

सविनय निवेदन है कि ${d.area}, ज़िला ${d.district} में यह समस्या है:

${d.description}
${d.since?`
यह समस्या ${d.since} से है।
`:""}
${b[3]}

अतः आपसे अनुरोध है कि:
1. शीघ्र ${b[5]}।
2. ज़िम्मेदार विभाग को आवश्यक निर्देश दें।
3. की गई कार्रवाई की जानकारी मुझे दें।

धन्यवाद।

भवदीय,
(आपका नाम)`:`Date: ${c}

To,
The concerned Public Grievance Redressal Officer,
District: ${d.district}

Subject: Request for early action on ${b[0].toLowerCase()} at ${d.area}

Respected Sir/Madam,

I wish to bring the following problem at ${d.area}, ${d.district} to your notice:

${d.description}
${d.since?`
The problem has continued since ${d.since}.
`:""}
${b[2]}

I therefore request you to:
1. ${b[4][0].toUpperCase()+b[4].slice(1)} at the earliest.
2. Direct the responsible department to act.
3. Inform me of the action taken.

Thank you.

Yours faithfully,
(Your name)`)),l(!0),h("");try{if(!(await fetch("https://jan-suraksha-source.onrender.com/v1/reports",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)})).ok)throw Error();h("Saved in JAN NAYVIKO. It has NOT been sent to the government yet. Use the steps below.")}catch{h("Could not save in JAN NAYVIKO. You can still send it to the government below.")}l(!1)},className:"space-y-4",children:[(0,b.jsxs)("label",{className:"block",children:["Type of problem",(0,b.jsx)("select",{name:"category",className:f,children:Object.entries(g).map(([a,c])=>(0,b.jsx)("option",{value:a,children:c},a))})]}),(0,b.jsxs)("label",{className:"block",children:["District",(0,b.jsx)("input",{name:"district",required:!0,minLength:2,maxLength:60,className:f})]}),(0,b.jsxs)("label",{className:"block",children:["Village or ward (no home address)",(0,b.jsx)("input",{name:"area",required:!0,minLength:2,maxLength:80,className:f})]}),(0,b.jsxs)("label",{className:"block",children:["What happened? (no names or phone numbers)",(0,b.jsx)("textarea",{name:"description",required:!0,minLength:10,maxLength:500,rows:4,className:f})]}),(0,b.jsxs)("label",{className:"block",children:["Since when? (optional)",(0,b.jsx)("input",{name:"since",maxLength:40,placeholder:"3 days / 3 दिन",className:f})]}),(0,b.jsxs)("label",{className:"block",children:["Complaint language",(0,b.jsxs)("select",{name:"language",className:f,children:[(0,b.jsx)("option",{value:"en",children:"English"}),(0,b.jsx)("option",{value:"hi",children:"हिन्दी"})]})]}),(0,b.jsxs)("label",{className:"flex gap-2",children:[(0,b.jsx)("input",{type:"checkbox",required:!0}),(0,b.jsxs)("span",{children:["I am 18 or older and agree that this report is saved as explained in the"," ",(0,b.jsx)(c.default,{href:"/privacy",className:"underline",children:"privacy notice"}),"."]})]}),(0,b.jsx)("button",{disabled:k,className:"w-full rounded-xl bg-[#1769AA] p-4 font-bold text-white",children:k?"Saving…":"Save report and prepare complaint"})]}),(0,b.jsx)("p",{role:"status",className:"font-bold",children:a}),i&&(0,b.jsxs)("section",{className:"space-y-3 rounded-3xl bg-white p-4 shadow-sm",children:[(0,b.jsx)("h2",{className:"text-xl font-bold",children:"Send to government"}),(0,b.jsx)("textarea",{value:i,onChange:a=>j(a.target.value),rows:10,"aria-label":"Your complaint",className:f}),(0,b.jsx)("button",{onClick:async function(){try{await navigator.clipboard.writeText(i),h("Complaint copied. Paste it on the government portal.")}catch{h("Select the text and copy it yourself.")}},className:"w-full rounded-xl border-2 border-[#1769AA] p-3 font-bold text-[#1769AA]",children:"1. Copy complaint"}),(0,b.jsx)("a",{href:"https://lokshikayat.bihar.gov.in",target:"_blank",rel:"noreferrer",className:"block rounded-xl bg-[#0F766E] p-3 text-center font-bold text-white",children:"2. Open Bihar Lok Shikayat"}),(0,b.jsx)("a",{href:"tel:18003456284",className:"block text-center underline",children:"Or call 1800-345-6284 (Bihar, toll-free)"}),(0,b.jsx)("a",{href:"https://pgportal.gov.in",target:"_blank",rel:"noreferrer",className:"block text-center underline",children:"Central government matters: pgportal.gov.in"}),(0,b.jsx)("p",{className:"text-sm",children:"Keep the reference number from the government. JAN NAYVIKO is not a government app."})]})]})})}],27250)}]);