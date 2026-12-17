import { ElButton, ElButtonGroup } from 'element-plus'

type ElButtonRealProps = InstanceType<typeof ElButton>['$props']

// 如果需要扩展自定义 Props，可在这里提前合并
// 使用@vue-ignore，来解决【Failed to resolve extends base type】错误
export interface YButtonProps extends /* @vue-ignore */ ElButtonRealProps {
}

type ElButtonGroupRealProps = InstanceType<typeof ElButtonGroup>['$props']

export interface YButtonGroupProps extends /* @vue-ignore */ ElButtonGroupRealProps {
    
}