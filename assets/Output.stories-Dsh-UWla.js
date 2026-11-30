import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n}from"./iframe-BIVoM3yg.js";import{n as r,t as i}from"./runtime-CuMH48Ek.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{i(),t(),r(),{within:a,userEvent:o}=__STORYBOOK_MODULE_TEST__,{expect:s}=__STORYBOOK_MODULE_TEST__,c={title:`Elements/<output>`},l=()=>n(`
        <output>
        </output>
        `,`
        <output>
            Hello world
        </output>
        `),l.storyName=`Live region available before content ✅`,l.play=async({canvasElement:e})=>{let t=a(e).getByRole(`button`);s(`Hello world`).not.toBeAnnounced(),await o.click(t),s(`Hello world`).toBeAnnounced(`polite`)},u=()=>n(`
        <div>
        </div>
        `,`
        <div>
            <output>
                Hello world
            </output>
        </div>
        `),u.storyName=`Live region unavailable before content ❌`,u.play=async({canvasElement:e})=>{let t=a(e).getByRole(`button`);s(`Hello world`).not.toBeAnnounced(),await o.click(t),s(`Hello world`).not.toBeAnnounced()},d=[`LiveRegionAvailableBeforeContent`,`LiveRegionUnavailableBeforeContent`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
  return createMountToggle(
    \`
        <output>
        </output>
        \`,
    \`
        <output>
            Hello world
        </output>
        \`,
  );
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => {
  return createMountToggle(
    \`
        <div>
        </div>
        \`,
    \`
        <div>
            <output>
                Hello world
            </output>
        </div>
        \`,
  );
}`,...u.parameters?.docs?.source}}}})))()}f();export{l as LiveRegionAvailableBeforeContent,u as LiveRegionUnavailableBeforeContent,d as __namedExportsOrder,c as default};