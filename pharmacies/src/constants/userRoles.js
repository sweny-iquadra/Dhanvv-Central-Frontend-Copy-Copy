export const UserRole = {
    SUPER_ADMIN: "SUPERADMIN",
    ADMIN: "ADMIN",
    TEAM: "TEAM",
};

export const isFullAdminRole = (user) => {
    return user?.isAdmin === true && user?.role === UserRole.SUPER_ADMIN;
};

export const hasUserManagementAccess = (user) => {
    return user?.isAdmin === true;
};
