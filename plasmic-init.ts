import { initPlasmicLoader } from "@plasmicapp/loader-nextjs/react-server-conditional";
export const PLASMIC = initPlasmicLoader({
    projects: [
        {
            id: "6MGmwjkHKNS1oZ4E7nwJcJ",  // ID of a project you are using
            token: "J3evU3f21Z5MVchHFU83bBNe1dHEnKhZCNYtxZalruWe2l6CYYp6Uo2robSZZwKxVDGXkPNMNix24mSwlMVQ"  // API token for that project
        }
    ],
    // Fetches the latest revisions, whether or not they were unpublished!
    // Disable for production to ensure you render only published changes.
    preview: true
})