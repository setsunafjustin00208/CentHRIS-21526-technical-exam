import type { PermissionResponse } from '~/types/permission';

const permissions = useState<string[]>('permissions', () => []);
const loading = useState<boolean>('permissions-loading', () => false);

export const usePermission = () => {
  const fetchPermissions = async () => {
    if (permissions.value.length > 0 || loading.value) return;

    try {
      loading.value = true;
      const response = await $fetch<PermissionResponse>('/api/permissions');
      permissions.value = response.permissions;
    } catch (error) {
      console.error('Failed to fetch permissions:', error);
    } finally {
      loading.value = false;
    }
  };

  const can = (permission: string): boolean => {
    return permissions.value.includes(permission);
  };

  const canAny = (permissionList: string[]): boolean => {
    if (permissionList.length === 0) return false;
    return permissionList.some((p) => permissions.value.includes(p));
  };

  const canAll = (permissionList: string[]): boolean => {
    if (permissionList.length === 0) return true;
    return permissionList.every((p) => permissions.value.includes(p));
  };

  return {
    permissions: readonly(permissions),
    fetchPermissions,
    can,
    canAny,
    canAll,
  };
};
