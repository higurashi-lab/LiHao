package com.cl.entity;

import com.baomidou.mybatisplus.annotations.TableId;
import com.baomidou.mybatisplus.annotations.TableName;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotEmpty;
import javax.validation.constraints.NotNull;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.lang.reflect.InvocationTargetException;

import java.io.Serializable;
import java.util.Date;
import java.util.List;
import java.math.BigDecimal;

import org.springframework.format.annotation.DateTimeFormat;
import com.fasterxml.jackson.annotation.JsonFormat;
import org.apache.commons.beanutils.BeanUtils;
import com.baomidou.mybatisplus.annotations.TableField;
import com.baomidou.mybatisplus.enums.FieldFill;
import com.baomidou.mybatisplus.enums.IdType;


/**
 * 托管订单
 * 数据库通用操作实体类（普通增删改查）
 * @author
 * @email
 * @date 2025-12-26
 */
@TableName("tuoguandingdan")
public class TuoguandingdanEntity<T> implements Serializable {
	private static final long serialVersionUID = 1L;


	public TuoguandingdanEntity() {

	}

	public TuoguandingdanEntity(T t) {
		try {
			BeanUtils.copyProperties(this, t);
		} catch (IllegalAccessException | InvocationTargetException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
	}

	/**
	 * 主键id
	 */
	@TableId
	private Long id;
	/**
	 * 订单编号
	 */
	private String dingdanbianhao;

	/**
	 * 需求ID
	 */
	private Long xuqiuId;

	/**
	 * 需求编号
	 */
	private String xuqiubianhao;

	/**
	 * 宠物名称
	 */
	private String chongwumingcheng;

	/**
	 * 托管类型
	 */
	private String tuoguanleixing;

	/**
	 * 托管天数
	 */
	private Integer tuoguantianshu;

	/**
	 * 开始时间
	 */
	@JsonFormat(locale="zh", timezone="GMT+8", pattern="yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat
	private Date kaishishijian;

	/**
	 * 结束时间
	 */
	@JsonFormat(locale="zh", timezone="GMT+8", pattern="yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat
	private Date jieshushijian;

	/**
	 * 实付费用
	 */
	private BigDecimal shifufeiyong;

	/**
	 * 订单状态
	 */
	private String dingdanzhuangtai;

	/**
	 * 支付状态
	 */
	private String zhifuzhuangtai;

	/**
	 * 支付时间
	 */
	@JsonFormat(locale="zh", timezone="GMT+8", pattern="yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat
	private Date zhifushijian;

	/**
	 * 接单时间
	 */
	@JsonFormat(locale="zh", timezone="GMT+8", pattern="yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat
	private Date jiedanshijian;

	/**
	 * 完成时间
	 */
	@JsonFormat(locale="zh", timezone="GMT+8", pattern="yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat
	private Date wanchengshijian;

	/**
	 * 用户ID
	 */
	private Long yonghuId;

	/**
	 * 用户姓名
	 */
	private String yonghuxingming;

	/**
	 * 联系电话
	 */
	private String lianxidianhua;

	/**
	 * 备注
	 */
	private String beizhu;


	@JsonFormat(locale="zh", timezone="GMT+8", pattern="yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat
	private Date addtime;

	public Date getAddtime() {
		return addtime;
	}
	public void setAddtime(Date addtime) {
		this.addtime = addtime;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}
	/**
	 * 设置：订单编号
	 */
	public void setDingdanbianhao(String dingdanbianhao) {
		this.dingdanbianhao = dingdanbianhao;
	}
	/**
	 * 获取：订单编号
	 */
	public String getDingdanbianhao() {
		return dingdanbianhao;
	}
	/**
	 * 设置：需求ID
	 */
	public void setXuqiuId(Long xuqiuId) {
		this.xuqiuId = xuqiuId;
	}
	/**
	 * 获取：需求ID
	 */
	public Long getXuqiuId() {
		return xuqiuId;
	}
	/**
	 * 设置：需求编号
	 */
	public void setXuqiubianhao(String xuqiubianhao) {
		this.xuqiubianhao = xuqiubianhao;
	}
	/**
	 * 获取：需求编号
	 */
	public String getXuqiubianhao() {
		return xuqiubianhao;
	}
	/**
	 * 设置：宠物名称
	 */
	public void setChongwumingcheng(String chongwumingcheng) {
		this.chongwumingcheng = chongwumingcheng;
	}
	/**
	 * 获取：宠物名称
	 */
	public String getChongwumingcheng() {
		return chongwumingcheng;
	}
	/**
	 * 设置：托管类型
	 */
	public void setTuoguanleixing(String tuoguanleixing) {
		this.tuoguanleixing = tuoguanleixing;
	}
	/**
	 * 获取：托管类型
	 */
	public String getTuoguanleixing() {
		return tuoguanleixing;
	}
	/**
	 * 设置：托管天数
	 */
	public void setTuoguantianshu(Integer tuoguantianshu) {
		this.tuoguantianshu = tuoguantianshu;
	}
	/**
	 * 获取：托管天数
	 */
	public Integer getTuoguantianshu() {
		return tuoguantianshu;
	}
	/**
	 * 设置：开始时间
	 */
	public void setKaishishijian(Date kaishishijian) {
		this.kaishishijian = kaishishijian;
	}
	/**
	 * 获取：开始时间
	 */
	public Date getKaishishijian() {
		return kaishishijian;
	}
	/**
	 * 设置：结束时间
	 */
	public void setJieshushijian(Date jieshushijian) {
		this.jieshushijian = jieshushijian;
	}
	/**
	 * 获取：结束时间
	 */
	public Date getJieshushijian() {
		return jieshushijian;
	}
	/**
	 * 设置：实付费用
	 */
	public void setShifufeiyong(BigDecimal shifufeiyong) {
		this.shifufeiyong = shifufeiyong;
	}
	/**
	 * 获取：实付费用
	 */
	public BigDecimal getShifufeiyong() {
		return shifufeiyong;
	}
	/**
	 * 设置：订单状态
	 */
	public void setDingdanzhuangtai(String dingdanzhuangtai) {
		this.dingdanzhuangtai = dingdanzhuangtai;
	}
	/**
	 * 获取：订单状态
	 */
	public String getDingdanzhuangtai() {
		return dingdanzhuangtai;
	}
	/**
	 * 设置：支付状态
	 */
	public void setZhifuzhuangtai(String zhifuzhuangtai) {
		this.zhifuzhuangtai = zhifuzhuangtai;
	}
	/**
	 * 获取：支付状态
	 */
	public String getZhifuzhuangtai() {
		return zhifuzhuangtai;
	}
	/**
	 * 设置：支付时间
	 */
	public void setZhifushijian(Date zhifushijian) {
		this.zhifushijian = zhifushijian;
	}
	/**
	 * 获取：支付时间
	 */
	public Date getZhifushijian() {
		return zhifushijian;
	}
	/**
	 * 设置：接单时间
	 */
	public void setJiedanshijian(Date jiedanshijian) {
		this.jiedanshijian = jiedanshijian;
	}
	/**
	 * 获取：接单时间
	 */
	public Date getJiedanshijian() {
		return jiedanshijian;
	}
	/**
	 * 设置：完成时间
	 */
	public void setWanchengshijian(Date wanchengshijian) {
		this.wanchengshijian = wanchengshijian;
	}
	/**
	 * 获取：完成时间
	 */
	public Date getWanchengshijian() {
		return wanchengshijian;
	}
	/**
	 * 设置：用户ID
	 */
	public void setYonghuId(Long yonghuId) {
		this.yonghuId = yonghuId;
	}
	/**
	 * 获取：用户ID
	 */
	public Long getYonghuId() {
		return yonghuId;
	}
	/**
	 * 设置：用户姓名
	 */
	public void setYonghuxingming(String yonghuxingming) {
		this.yonghuxingming = yonghuxingming;
	}
	/**
	 * 获取：用户姓名
	 */
	public String getYonghuxingming() {
		return yonghuxingming;
	}
	/**
	 * 设置：联系电话
	 */
	public void setLianxidianhua(String lianxidianhua) {
		this.lianxidianhua = lianxidianhua;
	}
	/**
	 * 获取：联系电话
	 */
	public String getLianxidianhua() {
		return lianxidianhua;
	}
	/**
	 * 设置：备注
	 */
	public void setBeizhu(String beizhu) {
		this.beizhu = beizhu;
	}
	/**
	 * 获取：备注
	 */
	public String getBeizhu() {
		return beizhu;
	}

}
