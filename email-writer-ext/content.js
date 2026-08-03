console.log("Email Writer");

function createToneSelector() {
    const select = document.createElement("select");

    select.className = "ai-tone-selector";

    const tones = [
    { value: "professional", label: "Professional" },
    { value: "friendly", label: "Friendly" },
    { value: "casual", label: "Casual" },
    { value: "formal", label: "Formal" },
    { value: "concise", label: "Short & Concise" }
    ];

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.textContent = "Select Tone";
    select.appendChild(defaultOption);

    tones.forEach(tone => {
    const option = document.createElement("option");
    option.value = tone.value;
    option.textContent = tone.label;
    select.appendChild(option);
    });

    return select;
}

function getEmailContent() {
    const selectors = [
    '.a3s.aiL',
    '.gmail_quote',
    '[role="main"] .a3s'
];

    for(const selector of selectors) {
        const content = document.querySelector(selector);
        if(content) {
            return content.innerText.trim();
        }

    }
    return '';
}

function findComposeToolbar(){
    const selectors = [
        '.btC', '.aDh', '[role="toolbar"]', '.gU.Up'
    ];

    for(const selector of selectors) {
        const toolbar = document.querySelector(selector);
        if(toolbar) {
            return toolbar;
        }
    }
    return null;
}

function createAIButton(){
    const button = document.createElement('button');
    button.className = 'T-I J-J5-Ji aoO v7 T-I-atl L3';
    button.style.marginRight = '8px';
    button.innerHTML = 'AI Reply';
    button.setAttribute('Role', 'button');
    button.setAttribute('data-tooltip', 'Generate AI Reply');
    return button;
}
function injectButton(){
    const existingButton = document.querySelector('.ai-reply-button');
    if (existingButton) {
        existingButton.remove();
    }

    const existingToneSelector =
    document.querySelector('.ai-tone-selector');

    if(existingToneSelector){
        existingToneSelector.remove();
    }

    const toolbar = findComposeToolbar();
    if(!toolbar) {
        console.log("Toolbar not found");
        return;
    }

    console.log("Toolbar found");
    const button = createAIButton();
    const toneSelector = createToneSelector();
    button.classList.add('ai-reply-button');

    button.addEventListener('click', async () => {
        try{
            button.innerHTML = 'Generating...';
            button.disabled = true;
            toneSelector.disabled = true;
            const emailContent = getEmailContent();

            const response = await fetch('http://localhost:8080/api/email/generate',{
                method: 'POST',
                headers: {
                    'Content-Type' : 'application/json',
                },
                body: JSON.stringify({
                    emailContent: emailContent,
                    tone: toneSelector.value || "professional"
                })
            });

            if(!response.ok) {
                throw new Error("API Request Failed");
            }

            const generatedReply = await response.text();

            const composeBox = document.querySelector(
                '[role="textbox"][g_editable="true"]'
            );
            if(composeBox) {
                composeBox.focus();
                document.execCommand('insertText', false, generatedReply);
            }

        } catch (error) {
            console.error("AI Reply Error:", error);
        } finally {
            button.innerHTML = 'AI Reply';
            button.disabled = false;
            toneSelector.disabled = false;
        }
    });

    toolbar.insertBefore(toneSelector, toolbar.firstChild);
    toolbar.insertBefore(button, toolbar.firstChild);
}

const observer = new MutationObserver((mutations) => {
    for(const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);
        const hasComposeElements = addedNodes.some(node =>
            node.nodeType === node.ELEMENT_NODE &&
            (node.matches('.aDh, .btC, [role="dialog"]')
            || node.querySelector('.aDh, .btC, [role="dialog"]'))
        );

        if (hasComposeElements) {
            console.log("Compose Window Detected.");
            setTimeout(injectButton, 500);
        }
    }
});

observer.observe(document.body, {
    childList: true,
    subtree: true
})