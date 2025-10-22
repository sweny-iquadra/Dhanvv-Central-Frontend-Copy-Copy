export const UserRole = {
    LAB_ADMIN: 'LAB_ADMIN',
    LAB_USER: 'LAB_USER',
    SUPER_ADMIN: 'SUPER_ADMIN'
};

export const getUserRoleLabel = (role) => {
    const labels = {
        [UserRole.LAB_ADMIN]: 'Lab Administrator',
        [UserRole.LAB_USER]: 'Lab User',
        [UserRole.SUPER_ADMIN]: 'Super Administrator'
    };
    return labels[role] || role;
};
