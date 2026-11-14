import { isMobile } from '../helpers/constants.js';

export const LoginAssistantsList = () => {
    const logins = [
        { id: 1, name: 'Dhanya' },
        { id: 4, name: 'Alex' },
        { id: 5, name: 'Ibrahim' },
        { id: 8, name: 'Samarth' },
        { id: 12, name: 'Nainika' },
        { id: 13, name: 'Arsheen' },
        { id: 15, name: 'Parvathy' },
        { id: 16, name: 'Yen' },
        { id: 18, name: 'Saniya' },
        { id: 19, name: 'Shivansh' },
        { id: 20, name: 'Jerry' },
    ];

    window.whograded = () => {
        let graderId = window.kclass.ng.context._paging?._currentPage?.gradingStudyUnitInfo?.BeforeGraderID;
        console.debug(`BeforeGraderID: ${graderId}`);
        if (graderId) {
            if (graderId.startsWith("A") || graderId == "DUMMY") {
                return;
            }
            if (graderId.length > 10) {
                let i = parseInt(graderId.substr(graderId.length - 2, 2));
                let login = logins.find(l => l.id == i);
                if (login) {
                    console.debug(login.name);
                }
            }
        }
    };

    return (
        <details class="loginAssistantsList" open={!isMobile}>
            <summary>Logins</summary>
            <ul>
                {logins.map(login => (
                    <li key={login.id}>{login.id}: {login.name}</li>
                ))}
            </ul>
        </details>
    );
};

export const RefreshButton = () => (
    <button
        class="loginRefreshBtn"
        onClick={() => window.location.href = window.location.href}
        title="refresh"
    >refresh</button>
);
