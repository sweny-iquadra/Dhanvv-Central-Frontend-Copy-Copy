export const StaffRole = {
    LAB_TECHNICIAN: 'LAB_TECHNICIAN',
    PHLEBOTOMIST: 'PHLEBOTOMIST'
};

export const getStaffRoleLabel = (role) => {
    const labels = {
        [StaffRole.LAB_TECHNICIAN]: 'Lab Technician',
        [StaffRole.PHLEBOTOMIST]: 'Phlebotomist'
    };
    return labels[role] || role;
};
