import React, { useCallback, useRef, useState, type FC } from "react";
import "./App.css";

import { createInstance } from "@module-federation/enhanced/runtime";

const mf = createInstance({
    name: "host",
    remotes: [
        {
            name: "mf_remote",
            entry: "http://localhost:3001/manifest.json",
            shareScope: "default",
        },
    ],
});

function App() {
    const [form, setForm] = useState<FC | null>(null);
    const formRef = useRef(null);

    const handleLoadModule = async () => {
        const RemoteForm = React.lazy(() => mf.loadRemote("mf_remote/Form"));

        setForm(RemoteForm);
    };

    const renderForm = useCallback(() => {
        if (!form) {
            return null;
        }

        const Comp = form;

        return <Comp ref={formRef} />;
    }, [form]);

    return (
        <div>
            {!form && <button onClick={handleLoadModule}>Load remote</button>}

            <React.Suspense fallback="Loading Remote ...">{renderForm()}</React.Suspense>

            {form && (
                <button
                    onClick={() => {
                        formRef.current?.submit();
                    }}
                >
                    Submit
                </button>
            )}
        </div>
    );
}

export default App;
