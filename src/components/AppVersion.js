// AppVersion component placeholder import React, { useState } from "react";

import React, { useState } from "react";

const AppVersion = () => {
    const [uatMode, setUatMode] = useState(false);
    const appVersion = "1.0.0";

    return (
        <div>
            <h2>App Version: {appVersion}</h2>
            <label>
                <input
                    type="checkbox"
                    checked={uatMode}
                    onChange={(e) => setUatMode(e.target.checked)}
                />
                Enable UAT Mode
            </label>
            <p>{uatMode ? "UAT Mode Active" : "Production Mode"}</p>
        </div>
    );
};

export default AppVersion;


