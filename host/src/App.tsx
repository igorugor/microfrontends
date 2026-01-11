import React, { useCallback, useState, type FC } from "react";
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
    const [button, setButton] = useState<FC | null>(null);

    const handleLoadModule = () => {
        const RemoteButton = React.lazy(() => mf.loadRemote("mf_remote/Button"));

        setButton(RemoteButton);
    };

    const renderButton = useCallback(() => {
        if (!button) {
            return null;
        }

        const Comp = button;

        return <Comp />;
    }, [button]);

    return (
        <div>
            <button onClick={handleLoadModule}>Load remote</button>

            <React.Suspense fallback="Loading Button">{renderButton()}</React.Suspense>
        </div>
    );
}

export default App;
